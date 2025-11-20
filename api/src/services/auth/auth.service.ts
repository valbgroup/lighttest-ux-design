import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { SupabaseService } from '../supabase/supabase.service';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface JWTPayload {
  sub: string;
  email: string;
  workspaceId?: string;
  role?: string;
  iat?: number;
  exp?: number;
}

export interface AuthResponse {
  user: any;
  accessToken: string;
  refreshToken?: string;
  workspace?: any;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private supabaseAuthClient: SupabaseClient;
  private supabaseAdminClient: SupabaseClient;

  constructor(
    private supabaseService: SupabaseService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {
    // Initialize Supabase Auth client with anon key for user operations
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseAnonKey = this.configService.get<string>('SUPABASE_ANON_KEY');
    const supabaseServiceRoleKey = this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');
    
    this.logger.log(`Initializing auth service with URL: ${supabaseUrl}`);
    this.logger.log(`Anon key available: ${!!supabaseAnonKey}`);
    this.logger.log(`Service role key available: ${!!supabaseServiceRoleKey}`);
    
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Supabase URL and Anon Key are required for authentication');
    }

    this.supabaseAuthClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: false,
      },
    });

    // Initialize admin client for user management operations
    if (supabaseServiceRoleKey) {
      this.logger.log('Initializing admin client with service role key');
      this.supabaseAdminClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    } else {
      this.logger.warn('Service role key not available - admin operations will fail');
    }
  }

  async validateUser(email: string, password: string): Promise<any> {
    try {
      // Use Supabase Auth to validate user
      const { data, error } = await this.supabaseAuthClient.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        return null;
      }

      // Get user profile from our users table
      const { data: userProfile } = await this.supabaseService
        .getClient()
        .from('users')
        .select('*')
        .eq('id', data.user.id)
        .single();

      return userProfile || {
        id: data.user.id,
        email: data.user.email,
        first_name: data.user.user_metadata?.first_name,
        last_name: data.user.user_metadata?.last_name,
      };
    } catch (error) {
      this.logger.error(`Error validating user: ${error.message}`);
      return null;
    }
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Use Supabase Auth for authentication
      const { data: authData, error: authError } = await this.supabaseAuthClient.auth.signInWithPassword({
        email,
        password,
      });

      if (authError || !authData.user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const user = authData.user;
      
      // Get user's workspace from our database
      const workspaceId = await this.supabaseService.getUserWorkspace(user.id);
      
      // Get user's role
      const { data: roleData } = await this.supabaseService
        .getClient()
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .single();

      // Create JWT payload with Supabase user data
      const payload: JWTPayload = {
        sub: user.id,
        email: user.email!,
        workspaceId,
        role: roleData?.role,
      };

      const accessToken = this.jwtService.sign(payload);
      
      // Get workspace details if available
      let workspace = null;
      if (workspaceId) {
        const { data: workspaceData } = await this.supabaseService
          .getClient()
          .from('workspaces')
          .select('*')
          .eq('id', workspaceId)
          .single();
        workspace = workspaceData;
      }

      // Get user profile data from our users table
      const { data: userProfile } = await this.supabaseService
        .getClient()
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      return {
        user: userProfile || {
          id: user.id,
          email: user.email,
          first_name: user.user_metadata?.first_name,
          last_name: user.user_metadata?.last_name,
        },
        accessToken,
        workspace,
      };
    } catch (error) {
      this.logger.error(`Login error: ${error.message}`);
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    organizationName: string;
    organizationProfile: 'Education' | 'Professional';
    planId?: string;
  }): Promise<AuthResponse> {
    try {
      this.logger.log(`Registering user: ${userData.email}`);
      
      // Check if admin client is available
      if (!this.supabaseAdminClient) {
        throw new Error('Admin client not configured for user management');
      }

      // Create user with Supabase Admin API (doesn't require anonymous sign-ins)
      this.logger.log(`Creating user with email: ${userData.email}`);
      this.logger.log(`User data: ${JSON.stringify(userData)}`);
      
      const createUserData = {
        email: userData.email,
        password: userData.password,
        email_confirm: true, // Auto-confirm email since this is admin creation
        user_metadata: {
          first_name: userData.firstName,
          last_name: userData.lastName,
        },
      };
      
      this.logger.log(`Creating user with data: ${JSON.stringify(createUserData)}`);
      this.logger.log(`Admin client available: ${!!this.supabaseAdminClient}`);
      
      const { data: authData, error: authError } = await this.supabaseAdminClient.auth.admin.createUser(createUserData);

      this.logger.log(`Auth result: ${JSON.stringify({ authData, authError })}`);

      if (authError || !authData.user) {
        throw new Error(`Failed to create user: ${authError?.message || 'Unknown error'}`);
      }

      const user = authData.user;

      // Create user profile in our users table
      const { data: userProfile, error: userError } = await this.supabaseService
        .getClient()
        .from('users')
        .insert({
          id: user.id,
          email: user.email!,
          first_name: userData.firstName,
          last_name: userData.lastName,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (userError) {
        // Rollback Supabase Auth user if our database insert fails
        await this.supabaseAuthClient.auth.admin.deleteUser(user.id);
        throw new Error(`Failed to create user profile: ${userError.message}`);
      }

      // Create workspace
      const { data: workspace, error: workspaceError } = await this.supabaseService
        .getClient()
        .from('workspaces')
        .insert({
          name: userData.organizationName,
          profile: userData.organizationProfile,
          super_admin_id: user.id,
          plan_id: userData.planId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (workspaceError) {
        // Rollback both Supabase Auth user and our database user if workspace creation fails
        await this.supabaseAuthClient.auth.admin.deleteUser(user.id);
        await this.supabaseService.getClient().from('users').delete().eq('id', user.id);
        throw new Error(`Failed to create workspace: ${workspaceError.message}`);
      }

      // Assign user to workspace
      await this.supabaseService
        .getClient()
        .from('workspace_users')
        .insert({
          user_id: user.id,
          workspace_id: workspace.id,
          created_at: new Date().toISOString(),
        });

      // Assign super admin role
      await this.supabaseService
        .getClient()
        .from('user_roles')
        .insert({
          user_id: user.id,
          role: 'super_admin',
          workspace_id: workspace.id,
          created_at: new Date().toISOString(),
        });

      // Generate JWT token
      const payload: JWTPayload = {
        sub: user.id,
        email: user.email!,
        workspaceId: workspace.id,
        role: 'super_admin',
      };

      const accessToken = this.jwtService.sign(payload);

      return {
        user: userProfile,
        accessToken,
        workspace,
      };
    } catch (error) {
      this.logger.error(`Registration error: ${error.message}`);
      throw error;
    }
  }

  async validateToken(token: string): Promise<JWTPayload> {
    try {
      // First try to validate as our own JWT token
      return this.jwtService.verify(token);
    } catch (error) {
      // If our JWT validation fails, try Supabase token validation
      try {
        const supabaseUser = await this.validateSupabaseToken(token);
        
        // Get user data from our database
        const { data: userProfile } = await this.supabaseService
          .getClient()
          .from('users')
          .select('*')
          .eq('id', supabaseUser.id)
          .single();

        if (!userProfile) {
          throw new UnauthorizedException('User not found in database');
        }

        // Get user's workspace and role
        const workspaceId = await this.supabaseService.getUserWorkspace(supabaseUser.id);
        
        const { data: roleData } = await this.supabaseService
          .getClient()
          .from('user_roles')
          .select('role')
          .eq('user_id', supabaseUser.id)
          .single();

        // Return JWT payload format
        return {
          sub: supabaseUser.id,
          email: supabaseUser.email!,
          workspaceId,
          role: roleData?.role,
        };
      } catch (supabaseError) {
        this.logger.error(`Token validation failed: ${supabaseError.message}`);
        throw new UnauthorizedException('Invalid token');
      }
    }
  }

  async hashPassword(password: string): Promise<string> {
    const saltRounds = this.configService.get<number>('BCRYPT_SALT_ROUNDS', 10);
    return bcrypt.hash(password, saltRounds);
  }

  async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  // New method to validate Supabase JWT token directly
  async validateSupabaseToken(token: string): Promise<any> {
    try {
      const { data: { user }, error } = await this.supabaseAuthClient.auth.getUser(token);
      
      if (error || !user) {
        throw new UnauthorizedException('Invalid Supabase token');
      }

      return user;
    } catch (error) {
      this.logger.error(`Supabase token validation failed: ${error.message}`);
      throw new UnauthorizedException('Invalid Supabase token');
    }
  }
}