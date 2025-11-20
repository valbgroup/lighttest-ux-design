import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class SessionsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 10, type?: string) {
    try {
      const offset = (page - 1) * limit;
      
      let query = this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: false });

      if (type) {
        query = query.eq('type', type);
      }

      const { data, error, count } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      const total = count || 0;
      const pages = Math.ceil(total / limit);

      return {
        sessions: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch sessions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(sessionData: any, currentUserId: string, workspaceId: string) {
    try {
      // Normalize and validate mode
      const mode = (sessionData.mode || 'public').toLowerCase();
      if (!['public', 'private'].includes(mode)) {
        throw new HttpException(
          'Mode must be either "public" or "private"',
          HttpStatus.BAD_REQUEST
        );
      }

      // Normalize and validate status
      const status = (sessionData.status || 'draft').toLowerCase();
      if (!['draft', 'scheduled', 'active', 'completed', 'archived'].includes(status)) {
        throw new HttpException(
          'Status must be one of: draft, scheduled, active, completed, archived',
          HttpStatus.BAD_REQUEST
        );
      }

      // Map frontend fields to backend fields
      const backendData = {
        name: sessionData.name,
        description: sessionData.description,
        type: sessionData.type || 'standard',
        status: status,
        access_code: sessionData.accessCode,
        start_date: sessionData.startDate,
        end_date: sessionData.endDate,
        is_permanent: sessionData.isPermanent || false,
        timezone: sessionData.timezone || 'UTC',
        mode: mode,
        max_participants: sessionData.maxParticipants,
        guest_fields: sessionData.guestFields || {},
        settings: sessionData.settings || {},
        antifraud_settings: sessionData.antifraudSettings || {},
        notification_settings: sessionData.notificationSettings || {},
      };

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
        .insert([{
          ...backendData,
          workspace_id: workspaceId,
          created_by: currentUserId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }])
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      // Create frontend ID mapping
      try {
        const { error: mappingError } = await this.supabaseService.getClient()
          .from('frontend_id_mapping')
          .insert([{
            table_name: 'sessions',
            uuid_id: data.id,
          }]);

        if (mappingError) {
          console.error('Failed to create frontend ID mapping:', mappingError);
          throw new HttpException(
            `Failed to create frontend ID mapping: ${mappingError.message}`,
            HttpStatus.INTERNAL_SERVER_ERROR
          );
        }
      } catch (mappingError) {
        console.error('Mapping creation error:', mappingError);
        throw mappingError;
      }

      // Handle linked tests if provided
      if (sessionData.linkedTestId) {
        // Map frontend test ID to UUID
        const { data: mappingData } = await this.supabaseService.getClient()
          .from('frontend_id_mapping')
          .select('uuid_id')
          .eq('table_name', 'tests')
          .eq('frontend_id', sessionData.linkedTestId)
          .single();

        if (mappingData) {
          await this.supabaseService.getClient()
            .from('session_tests')
            .insert([{
              session_id: data.id,
              test_id: mappingData.uuid_id,
              test_order: 1,
              is_mandatory: true,
            }]);
        }
      }

      // Return frontend-compatible format by querying the view
      // Get the frontend_id from the mapping table first
      const { data: mappingData, error: mappingLookupError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('frontend_id')
        .eq('table_name', 'sessions')
        .eq('uuid_id', data.id)
        .single();

      if (mappingLookupError) {
        console.error('Error looking up frontend ID mapping:', mappingLookupError);
        throw new HttpException(
          `Failed to retrieve frontend ID mapping: ${mappingLookupError.message}`,
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }

      if (!mappingData) {
        console.error('No mapping data found for session UUID:', data.id);
        throw new HttpException(
          'Failed to retrieve frontend ID mapping - no mapping found',
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }

      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', mappingData.frontend_id)
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, sessionData: any, workspaceId: string) {
    try {
      // Validate mode if provided
      if (sessionData.mode) {
        const mode = sessionData.mode.toLowerCase();
        if (!['public', 'private'].includes(mode)) {
          throw new HttpException(
            'Mode must be either "public" or "private"',
            HttpStatus.BAD_REQUEST
          );
        }
        sessionData.mode = mode;
      }

      // Validate status if provided
      if (sessionData.status) {
        const status = sessionData.status.toLowerCase();
        if (!['draft', 'scheduled', 'active', 'completed', 'archived'].includes(status)) {
          throw new HttpException(
            'Status must be one of: draft, scheduled, active, completed, archived',
            HttpStatus.BAD_REQUEST
          );
        }
        sessionData.status = status;
      }

      // Map frontend fields to backend fields
      const backendData = {
        name: sessionData.name,
        description: sessionData.description,
        type: sessionData.type,
        status: sessionData.status,
        access_code: sessionData.accessCode,
        start_date: sessionData.startDate,
        end_date: sessionData.endDate,
        is_permanent: sessionData.isPermanent,
        timezone: sessionData.timezone,
        mode: sessionData.mode,
        max_participants: sessionData.maxParticipants,
        guest_fields: sessionData.guestFields,
        settings: sessionData.settings,
        antifraud_settings: sessionData.antifraudSettings,
        notification_settings: sessionData.notificationSettings,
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
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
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
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update session',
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
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
        .delete()
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format
      return { id: parseInt(id) };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async archive(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
        .update({
          status: 'archived',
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
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to archive session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getArchived(workspaceId: string, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
        .eq('status', 'archived')
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: false });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      const total = count || 0;
      const pages = Math.ceil(total / limit);

      return {
        sessions: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch archived sessions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async start(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
        .update({
          status: 'active',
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
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to start session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async end(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('sessions')
        .update({
          status: 'completed',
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
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to end session',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getMonitoring(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      // Get session monitoring data
      const { data: sessionData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('id', parseInt(id))
        .eq('workspace_id', workspaceId)
        .single();

      if (!sessionData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      // Get participant results for this session
      const { data: resultsData } = await this.supabaseService.getClient()
        .from('frontend_participant_results')
        .select('*')
        .eq('session_id', uuid)
        .eq('workspace_id', workspaceId);

      return {
        session: sessionData,
        participants: resultsData || [],
        totalParticipants: resultsData?.length || 0,
        completedParticipants: resultsData?.filter(r => r.status === 'completed').length || 0,
        averageScore: sessionData.avgScore || 0,
        passRate: sessionData.passRate || 0,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch session monitoring data',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getResults(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      // Get participant results for this session
      const { data: resultsData } = await this.supabaseService.getClient()
        .from('frontend_participant_results')
        .select('*')
        .eq('session_id', uuid)
        .eq('workspace_id', workspaceId)
        .order('created_at', { ascending: false });

      return {
        results: resultsData || [],
        total: resultsData?.length || 0,
        completed: resultsData?.filter(r => r.status === 'completed').length || 0,
        averageScore: resultsData?.reduce((sum, r) => sum + (r.score || 0), 0) / (resultsData?.length || 1) || 0,
        passRate: resultsData?.filter(r => r.passed).length / (resultsData?.length || 1) * 100 || 0,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch session results',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getParticipants(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'sessions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Session not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      // Get participants for this session
      const { data: participantsData } = await this.supabaseService.getClient()
        .from('frontend_participants')
        .select('*')
        .eq('session_id', uuid)
        .eq('workspace_id', workspaceId)
        .order('created_at', { ascending: false });

      return {
        participants: participantsData || [],
        total: participantsData?.length || 0,
        completed: participantsData?.filter(p => p.status === 'completed').length || 0,
        inProgress: participantsData?.filter(p => p.status === 'in_progress').length || 0,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch session participants',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}