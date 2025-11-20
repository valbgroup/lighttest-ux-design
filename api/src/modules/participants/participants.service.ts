import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class ParticipantsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 50) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await this.supabaseService.getClient()
        .from('frontend_participants')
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
        participants: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch participants',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_participants')
        .select('*')
        .eq('id', parseInt(id))
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Participant not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch participant',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(participantData: any, currentUserId: string, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        first_name: participantData.name?.split(' ')[0] || participantData.firstName,
        last_name: participantData.name?.split(' ').slice(1).join(' ') || participantData.lastName || '',
        email: participantData.email,
        phone: participantData.phone,
        date_of_birth: participantData.dateOfBirth,
        group_id: participantData.group,
        status: participantData.status || 'active',
        metadata: participantData.metadata || {},
      };

      const { data, error } = await this.supabaseService.getClient()
        .from('participants')
        .insert([{
          ...backendData,
          workspace_id: workspaceId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_participants')
        .select('*')
        .eq('id', data.id)
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create participant',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, participantData: any, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        first_name: participantData.name?.split(' ')[0] || participantData.firstName,
        last_name: participantData.name?.split(' ').slice(1).join(' ') || participantData.lastName,
        email: participantData.email,
        phone: participantData.phone,
        date_of_birth: participantData.dateOfBirth,
        group_id: participantData.group,
        status: participantData.status,
        metadata: participantData.metadata,
      };

      // Remove undefined/null values
      Object.keys(backendData).forEach(key => {
        if (backendData[key] === undefined || backendData[key] === null) {
          delete backendData[key];
        }
      });

      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'participants')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Participant not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('participants')
        .update({
          ...backendData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Participant not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_participants')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update participant',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async remove(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'participants')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Participant not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('participants')
        .delete()
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Participant not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format
      return { id: parseInt(id) };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete participant',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getResults(sessionId: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(sessionId))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_participant_results')
        .select('*')
        .eq('session_id', uuid)
        .eq('workspace_id', workspaceId)
        .order('score', { ascending: false });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data || [];
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch participant results',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}