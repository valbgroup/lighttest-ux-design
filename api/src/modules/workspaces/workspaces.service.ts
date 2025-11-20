import { Injectable, HttpException, HttpStatus, NotFoundException, ForbiddenException } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';
import { JWTPayload } from '../../services/auth/auth.service';

export interface Workspace {
  id: number;
  name: string;
  profile: string;
  admin: string;
  plan: string;
  status: string;
  created: string;
  users: number;
}

export interface CreateWorkspaceDto {
  name: string;
  profile: string;
  super_admin_id?: string;
  plan_id?: string;
  subscription_start?: string;
  subscription_expiry?: string;
  settings?: any;
}

export interface UpdateWorkspaceDto {
  name?: string;
  profile?: string;
  status?: string;
  plan_id?: string;
  subscription_start?: string;
  subscription_expiry?: string;
  settings?: any;
}

@Injectable()
export class WorkspacesService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(user: JWTPayload, page = 1, limit = 10, status?: string): Promise<{
    data: Workspace[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    try {
      // Check if user is Business Admin
      if (!this.isBusinessAdmin(user)) {
        throw new ForbiddenException('Only Business Admin can access all workspaces');
      }

      const offset = (page - 1) * limit;
      
      let query = this.supabaseService.getClient()
        .from('frontend_workspaces')
        .select('*', { count: 'exact' })
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: false });

      if (status) {
        query = query.eq('status', status);
      }

      const { data, error, count } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      const total = count || 0;
      const totalPages = Math.ceil(total / limit);

      const workspaces: Workspace[] = (data || []).map(this.mapToFrontendWorkspace);

      return {
        data: workspaces,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch workspaces',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(user: JWTPayload, id: number): Promise<Workspace> {
    try {
      // Check if user is Business Admin
      if (!this.isBusinessAdmin(user)) {
        throw new ForbiddenException('Only Business Admin can access workspaces');
      }

      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_workspaces')
        .select('*')
        .eq('frontend_id', id)
        .single();

      if (error || !data) {
        throw new NotFoundException(`Workspace with ID ${id} not found`);
      }

      return this.mapToFrontendWorkspace(data);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(workspaceData: any, currentUserId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('workspaces')
        .insert([{
          ...workspaceData,
          created_by: currentUserId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, workspaceData: any) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('workspaces')
        .update({
          ...workspaceData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Workspace not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async remove(id: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('workspaces')
        .delete()
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Workspace not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getStats(id: string) {
    try {
      // Get workspace stats
      const { data: workspaceData, error: workspaceError } = await this.supabaseService.getClient()
        .from('workspaces')
        .select('*')
        .eq('id', id)
        .single();

      if (workspaceError || !workspaceData) {
        throw new HttpException('Workspace not found', HttpStatus.NOT_FOUND);
      }

      // Get user count
      const { count: userCount, error: userError } = await this.supabaseService.getClient()
        .from('users')
        .select('*', { count: 'exact', head: true })
        .eq('workspace_id', id);

      if (userError) {
        throw new HttpException(userError.message, HttpStatus.BAD_REQUEST);
      }

      // Get test count
      const { count: testCount, error: testError } = await this.supabaseService.getClient()
        .from('tests')
        .select('*', { count: 'exact', head: true })
        .eq('workspace_id', id);

      if (testError) {
        throw new HttpException(testError.message, HttpStatus.BAD_REQUEST);
      }

      // Get session count
      const { count: sessionCount, error: sessionError } = await this.supabaseService.getClient()
        .from('sessions')
        .select('*', { count: 'exact', head: true })
        .eq('workspace_id', id);

      if (sessionError) {
        throw new HttpException(sessionError.message, HttpStatus.BAD_REQUEST);
      }

      return {
        workspace: workspaceData,
        stats: {
          total_users: userCount || 0,
          total_tests: testCount || 0,
          total_sessions: sessionCount || 0,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch workspace stats',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getMembers(workspaceId: string, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await this.supabaseService.getClient()
        .from('users')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: false });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      const total = count || 0;
      const pages = Math.ceil(total / limit);

      return {
        members: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch workspace members',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addMember(workspaceId: string, memberData: any) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('users')
        .update({
          workspace_id: workspaceId,
          role: memberData.role || 'user',
          updated_at: new Date().toISOString(),
        })
        .eq('id', memberData.userId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to add member to workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async updateMemberRole(workspaceId: string, userId: string, roleData: any) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('users')
        .update({
          role: roleData.role,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('User not found in workspace', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update member role',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async removeMember(workspaceId: string, userId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('users')
        .update({
          workspace_id: null,
          role: null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('User not found in workspace', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to remove member from workspace',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private mapToFrontendWorkspace(data: any): Workspace {
    return {
      id: data.frontend_id,
      name: data.name || '',
      profile: data.profile || '',
      admin: data.super_admin_name || data.admin || '',
      plan: data.plan_name || data.plan || '',
      status: data.status || 'active',
      created: data.created_at,
      users: data.user_count || 0,
    };
  }

  private isBusinessAdmin(user: JWTPayload): boolean {
    return user.role === 'business_admin';
  }
}