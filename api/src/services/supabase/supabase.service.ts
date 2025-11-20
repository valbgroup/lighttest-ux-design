import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private readonly logger = new Logger(SupabaseService.name);
  private supabase: SupabaseClient;

  constructor(private configService: ConfigService) {
    const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
    const supabaseKey = this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase URL and Service Role Key are required');
    }

    this.supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    this.logger.log('Supabase client initialized');
  }

  getClient(): SupabaseClient {
    return this.supabase;
  }

  getAuthClient(): SupabaseClient['auth'] {
    return this.supabase.auth;
  }

  getStorageClient(): SupabaseClient['storage'] {
    return this.supabase.storage;
  }

  getRealtimeClient(): SupabaseClient['realtime'] {
    return this.supabase.realtime;
  }

  // Helper method to get workspace ID from user
  async getUserWorkspace(userId: string): Promise<string | null> {
    try {
      const { data, error } = await this.supabase
        .from('workspace_users')
        .select('workspace_id')
        .eq('user_id', userId)
        .single();

      if (error) {
        this.logger.error(`Error getting user workspace: ${error.message}`);
        return null;
      }

      return data?.workspace_id || null;
    } catch (error) {
      this.logger.error(`Error getting user workspace: ${error.message}`);
      return null;
    }
  }

  // Helper method to check user role
  async hasRole(userId: string, role: string): Promise<boolean> {
    try {
      const { data, error } = await this.supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', role)
        .single();

      if (error) {
        return false;
      }

      return !!data;
    } catch (error) {
      this.logger.error(`Error checking user role: ${error.message}`);
      return false;
    }
  }
}