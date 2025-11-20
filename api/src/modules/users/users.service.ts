import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';
import { JWTPayload } from '../../services/auth/auth.service';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  profile?: string;
  status?: string;
  created?: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  role: string;
  profile?: string;
  status?: string;
  workspace_id?: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: string;
  profile?: string;
  status?: string;
}

@Injectable()
export class UsersService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(user: JWTPayload, page = 1, limit = 10): Promise<{
    data: User[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const offset = (page - 1) * limit;
    
    // Check if user is Business Admin (platform level)
    if (!this.isBusinessAdmin(user)) {
      throw new ForbiddenException('Only Business Admin can access all users');
    }

    const { data, error, count } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*', { count: 'exact' })
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }

    const users: User[] = (data || []).map(this.mapToFrontendUser);

    return {
      data: users,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    };
  }

  async findOne(user: JWTPayload, id: number): Promise<User> {
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (error || !data) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check if user has access to this user (same workspace or business admin)
    if (!this.isBusinessAdmin(user) && data.workspace_id !== user.workspaceId) {
      throw new ForbiddenException('You do not have access to this user');
    }

    return this.mapToFrontendUser(data);
  }

  async findProfile(user: JWTPayload): Promise<User> {
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('user_id', user.sub)
      .single();

    if (error || !data) {
      throw new NotFoundException('User profile not found');
    }

    return this.mapToFrontendUser(data);
  }

  async create(user: JWTPayload, createUserDto: CreateUserDto): Promise<User> {
    // Check if user is Business Admin or has admin role in workspace
    if (!this.isBusinessAdmin(user) && !this.hasWorkspaceRole(user, ['admin', 'super_admin'])) {
      throw new ForbiddenException('Insufficient permissions to create users');
    }

    // For business admin, we need to specify which workspace
    if (this.isBusinessAdmin(user) && !createUserDto['workspace_id']) {
      throw new Error('Workspace ID is required for Business Admin user creation');
    }

    const workspaceId = this.isBusinessAdmin(user) ? createUserDto['workspace_id'] : user.workspaceId;

    // First, create the auth user in Supabase Auth
    const { data: authData, error: authError } = await this.supabaseService.getAuthClient()
      .admin.createUser({
        email: createUserDto.email,
        email_confirm: true,
        user_metadata: {
          full_name: createUserDto.name,
          role: createUserDto.role,
          profile: createUserDto.profile,
        },
      });

    if (authError) {
      throw new Error(`Failed to create auth user: ${authError.message}`);
    }

    // Then create the workspace user entry
    const { data: workspaceUserData, error: workspaceUserError } = await this.supabaseService.getClient()
      .from('workspace_users')
      .insert({
        workspace_id: workspaceId,
        user_id: authData.user.id,
        role: createUserDto.role,
        status: createUserDto.status || 'active',
      })
      .select()
      .single();

    if (workspaceUserError) {
      // Rollback auth user creation
      await this.supabaseService.getAuthClient()
        .admin.deleteUser(authData.user.id);
      throw new Error(`Failed to create workspace user: ${workspaceUserError.message}`);
    }

    // Get the newly created user from the frontend view
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('user_id', authData.user.id)
      .single();

    if (error || !data) {
      throw new Error(`Failed to fetch created user: ${error?.message || 'Unknown error'}`);
    }

    return this.mapToFrontendUser(data);
  }

  async update(user: JWTPayload, id: number, updateUserDto: UpdateUserDto): Promise<User> {
    // Check if user is Business Admin or has admin role in workspace
    if (!this.isBusinessAdmin(user) && !this.hasWorkspaceRole(user, ['admin', 'super_admin'])) {
      throw new ForbiddenException('Insufficient permissions to update users');
    }

    // First get the user to check workspace access
    const { data: existingUser, error: fetchError } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (fetchError || !existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check workspace access
    if (!this.isBusinessAdmin(user) && existingUser.workspace_id !== user.workspaceId) {
      throw new ForbiddenException('You do not have access to this user');
    }

    // Update user metadata in auth.users
    const { error: authError } = await this.supabaseService.getAuthClient()
      .admin.updateUserById(existingUser.user_id, {
        user_metadata: {
          full_name: updateUserDto.name,
          role: updateUserDto.role,
          profile: updateUserDto.profile,
        },
      });

    if (authError) {
      throw new Error(`Failed to update auth user: ${authError.message}`);
    }

    // Update workspace user entry
    const updateData: any = {};
    if (updateUserDto.role) updateData.role = updateUserDto.role;
    if (updateUserDto.status) updateData.status = updateUserDto.status;

    if (Object.keys(updateData).length > 0) {
      const { error: workspaceUserError } = await this.supabaseService.getClient()
        .from('workspace_users')
        .update(updateData)
        .eq('user_id', existingUser.user_id);

      if (workspaceUserError) {
        throw new Error(`Failed to update workspace user: ${workspaceUserError.message}`);
      }
    }

    // Get updated user
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (error || !data) {
      throw new Error(`Failed to fetch updated user: ${error?.message || 'Unknown error'}`);
    }

    return this.mapToFrontendUser(data);
  }

  async updateProfile(user: JWTPayload, updateUserDto: UpdateUserDto): Promise<User> {
    // Update user metadata in auth.users
    const { error: authError } = await this.supabaseService.getAuthClient().admin
      .updateUserById(user.sub, {
        user_metadata: {
          full_name: updateUserDto.name,
          profile: updateUserDto.profile,
        },
      });

    if (authError) {
      throw new Error(`Failed to update user profile: ${authError.message}`);
    }

    // Get updated user
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('user_id', user.sub)
      .single();

    if (error || !data) {
      throw new Error(`Failed to fetch updated profile: ${error?.message || 'Unknown error'}`);
    }

    return this.mapToFrontendUser(data);
  }

  async updateStatus(user: JWTPayload, id: number, status: string): Promise<User> {
    // Check if user is Business Admin or has admin role in workspace
    if (!this.isBusinessAdmin(user) && !this.hasWorkspaceRole(user, ['admin', 'super_admin'])) {
      throw new ForbiddenException('Insufficient permissions to update user status');
    }

    // First get the user to check workspace access
    const { data: existingUser, error: fetchError } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (fetchError || !existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check workspace access
    if (!this.isBusinessAdmin(user) && existingUser.workspace_id !== user.workspaceId) {
      throw new ForbiddenException('You do not have access to this user');
    }

    // Update workspace user status
    const { error: workspaceUserError } = await this.supabaseService.getClient()
      .from('workspace_users')
      .update({ status })
      .eq('user_id', existingUser.user_id);

    if (workspaceUserError) {
      throw new Error(`Failed to update user status: ${workspaceUserError.message}`);
    }

    // Get updated user
    const { data, error } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (error || !data) {
      throw new Error(`Failed to fetch updated user: ${error?.message || 'Unknown error'}`);
    }

    return this.mapToFrontendUser(data);
  }

  async remove(user: JWTPayload, id: number): Promise<void> {
    // Check if user is Business Admin or has admin role in workspace
    if (!this.isBusinessAdmin(user) && !this.hasWorkspaceRole(user, ['admin', 'super_admin'])) {
      throw new ForbiddenException('Insufficient permissions to delete users');
    }

    // First get the user to check workspace access
    const { data: existingUser, error: fetchError } = await this.supabaseService.getClient()
      .from('frontend_users')
      .select('*')
      .eq('frontend_id', id)
      .single();

    if (fetchError || !existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check workspace access
    if (!this.isBusinessAdmin(user) && existingUser.workspace_id !== user.workspaceId) {
      throw new ForbiddenException('You do not have access to this user');
    }

    // Delete workspace user entry first
    const { error: workspaceUserError } = await this.supabaseService.getClient()
      .from('workspace_users')
      .delete()
      .eq('user_id', existingUser.user_id);

    if (workspaceUserError) {
      throw new Error(`Failed to delete workspace user: ${workspaceUserError.message}`);
    }

    // Then delete auth user
    const { error: authError } = await this.supabaseService.getAuthClient()
      .admin.deleteUser(existingUser.user_id);

    if (authError) {
      throw new Error(`Failed to delete auth user: ${authError.message}`);
    }
  }

  private mapToFrontendUser(data: any): User {
    return {
      id: data.frontend_id,
      name: data.full_name || data.name || '',
      email: data.email || '',
      role: data.role || '',
      profile: data.profile || '',
      status: data.status || 'active',
      created: data.created_at,
    };
  }

  private isBusinessAdmin(user: JWTPayload): boolean {
    return user.role === 'business_admin';
  }

  private hasWorkspaceRole(user: JWTPayload, allowedRoles: string[]): boolean {
    return allowedRoles.includes(user.role);
  }
}