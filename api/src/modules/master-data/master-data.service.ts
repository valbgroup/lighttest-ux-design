import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class MasterDataService {
  constructor(private readonly supabaseService: SupabaseService) {}

  // Domains
  async getDomains(workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('domains')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch domains',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async createDomain(domainData: any, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('domains')
        .insert([{
          ...domainData,
          workspace_id: workspaceId,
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
        error.message || 'Failed to create domain',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Subdomains
  async getSubdomains(workspaceId: string, domainId?: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('subdomains')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (domainId) {
        query = query.eq('domain_id', domainId);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch subdomains',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Topics
  async getTopics(workspaceId: string, subdomainId?: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('topics')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (subdomainId) {
        query = query.eq('subdomain_id', subdomainId);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch topics',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Skills
  async getSkills(workspaceId: string, topicId?: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('skills')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (topicId) {
        query = query.eq('topic_id', topicId);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch skills',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Branches
  async getBranches(workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('branches')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch branches',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Tags
  async getTags(workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tags')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('name', { ascending: true });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch tags',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Difficulty Levels
  async getDifficultyLevels(workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('difficulty_levels')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('level', { ascending: true });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch difficulty levels',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}