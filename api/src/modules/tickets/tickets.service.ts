import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class TicketsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 10, status?: string) {
    try {
      const offset = (page - 1) * limit;
      
      let query = this.supabaseService.getClient()
        .from('tickets')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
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
      const pages = Math.ceil(total / limit);

      return {
        tickets: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch tickets',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tickets')
        .select('*')
        .eq('id', id)
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Ticket not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch ticket',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(ticketData: any, workspaceId: string, userId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tickets')
        .insert([{
          ...ticketData,
          workspace_id: workspaceId,
          created_by: userId,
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
        error.message || 'Failed to create ticket',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, ticketData: any, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tickets')
        .update({
          ...ticketData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Ticket not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update ticket',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async updateStatus(id: string, statusData: any, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tickets')
        .update({
          status: statusData.status,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Ticket not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update ticket status',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async remove(id: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('tickets')
        .delete()
        .eq('id', id)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Ticket not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete ticket',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}