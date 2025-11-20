import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class CertificatesService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await this.supabaseService.getClient()
        .from('frontend_certificates')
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
        certificates: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch certificates',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      // Convert frontend ID to UUID using the mapping table
      const { data: mappingData } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('entity_id')
        .eq('frontend_id', parseInt(id))
        .eq('entity_type', 'certificate')
        .single();

      if (!mappingData) {
        throw new HttpException('Certificate not found', HttpStatus.NOT_FOUND);
      }

      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_certificates')
        .select('*')
        .eq('id', mappingData.entity_id)
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Certificate not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch certificate',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(certificateData: any, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('certificates')
        .insert([{
          ...certificateData,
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
        error.message || 'Failed to create certificate',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, certificateData: any, workspaceId: string) {
    try {
      // Convert frontend ID to UUID using the mapping table
      const { data: mappingData } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('entity_id')
        .eq('frontend_id', parseInt(id))
        .eq('entity_type', 'certificate')
        .single();

      if (!mappingData) {
        throw new HttpException('Certificate not found', HttpStatus.NOT_FOUND);
      }

      const { data, error } = await this.supabaseService.getClient()
        .from('certificates')
        .update({
          ...certificateData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', mappingData.entity_id)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Certificate not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update certificate',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async generateCertificate(participantId: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .rpc('generate_participant_certificate', {
          participant_id: participantId,
          workspace_id: workspaceId,
        });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to generate certificate',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async downloadCertificate(id: string, workspaceId: string) {
    try {
      const certificate = await this.findOne(id, workspaceId);
      
      // Generate PDF or return certificate data
      return {
        certificate,
        downloadUrl: `/api/certificates/${id}/download`,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to download certificate',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}