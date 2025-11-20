import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class QuestionsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 50, filters?: any) {
    try {
      const offset = (page - 1) * limit;
      
      let query = this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.domain) {
        query = query.eq('domain_id', filters.domain);
      }
      if (filters?.subdomain) {
        query = query.eq('subdomain_id', filters.subdomain);
      }
      if (filters?.skill) {
        query = query.eq('topic_id', filters.skill);
      }
      if (filters?.difficulty) {
        query = query.eq('difficulty_id', filters.difficulty);
      }

      const { data, error, count } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      const total = count || 0;
      const pages = Math.ceil(total / limit);

      return {
        questions: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch questions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*')
        .eq('id', parseInt(id))
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch question',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(questionData: any, currentUserId: string, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        text: questionData.text,
        explanation: questionData.explanation,
        domain_id: questionData.domain,
        subdomain_id: questionData.subdomain,
        topic_id: questionData.skill,
        difficulty_id: questionData.difficulty,
        language_code: questionData.languageCode || 'en',
        status: questionData.status || 'active',
      };

      const { data, error } = await this.supabaseService.getClient()
        .from('questions')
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
      await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .insert([{
          table_name: 'questions',
          uuid_id: data.id,
        }]);

      // Handle choices if provided
      if (questionData.choices && questionData.choices.length > 0) {
        const choicesData = questionData.choices.map((choice, index) => ({
          question_id: data.id,
          choice_text: choice.text,
          is_correct: choice.id === questionData.correctAnswer,
          choice_order: index,
        }));

        await this.supabaseService.getClient()
          .from('question_choices')
          .insert(choicesData);
      }

      // Return frontend-compatible format by querying the view
      // Get the frontend_id from the mapping table first
      const { data: mappingData } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('frontend_id')
        .eq('table_name', 'questions')
        .eq('uuid_id', data.id)
        .single();

      if (!mappingData) {
        throw new HttpException(
          'Failed to retrieve frontend ID mapping',
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }

      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*')
        .eq('id', mappingData.frontend_id)
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create question',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, questionData: any, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        text: questionData.text,
        explanation: questionData.explanation,
        domain_id: questionData.domain,
        subdomain_id: questionData.subdomain,
        topic_id: questionData.skill,
        difficulty_id: questionData.difficulty,
        language_code: questionData.languageCode,
        status: questionData.status,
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
        .eq('table_name', 'questions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('questions')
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
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      // Handle choices update if provided
      if (questionData.choices && questionData.choices.length > 0) {
        // Delete existing choices
        await this.supabaseService.getClient()
          .from('question_choices')
          .delete()
          .eq('question_id', uuid);

        // Insert new choices
        const choicesData = questionData.choices.map((choice, index) => ({
          question_id: uuid,
          choice_text: choice.text,
          is_correct: choice.id === questionData.correctAnswer,
          choice_order: index,
        }));

        await this.supabaseService.getClient()
          .from('question_choices')
          .insert(choicesData);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update question',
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
        .eq('table_name', 'questions')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('questions')
        .delete()
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format
      return { id: parseInt(id) };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete question',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async bulkImport(questionsData: any[], currentUserId: string, workspaceId: string) {
    try {
      const results = [];
      
      for (const questionData of questionsData) {
        try {
          const result = await this.create(questionData, currentUserId, workspaceId);
          results.push({ success: true, data: result });
        } catch (error) {
          results.push({ success: false, error: error.message, data: questionData });
        }
      }

      return {
        imported: results.filter(r => r.success).length,
        failed: results.filter(r => !r.success).length,
        results,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to bulk import questions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async exportQuestions(exportData: any, workspaceId: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*')
        .eq('workspace_id', workspaceId);

      // Apply filters if provided
      if (exportData.domain) {
        query = query.eq('domain_id', exportData.domain);
      }
      if (exportData.subdomain) {
        query = query.eq('subdomain_id', exportData.subdomain);
      }
      if (exportData.skill) {
        query = query.eq('topic_id', exportData.skill);
      }
      if (exportData.difficulty) {
        query = query.eq('difficulty_id', exportData.difficulty);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      // Format data for export
      const exportFormat = exportData.format || 'json';
      
      if (exportFormat === 'csv') {
        // Convert to CSV format
        const csvData = this.convertToCSV(data || []);
        return {
          format: 'csv',
          data: csvData,
          count: data?.length || 0,
        };
      }

      return {
        format: 'json',
        data: data || [],
        count: data?.length || 0,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to export questions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async searchQuestions(filters: any, workspaceId: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*')
        .eq('workspace_id', workspaceId);

      // Apply search filters
      if (filters.query) {
        query = query.or(`text.ilike.%${filters.query}%,explanation.ilike.%${filters.query}%`);
      }
      if (filters.domain) {
        query = query.eq('domain_id', filters.domain);
      }
      if (filters.subdomain) {
        query = query.eq('subdomain_id', filters.subdomain);
      }
      if (filters.skill) {
        query = query.eq('topic_id', filters.skill);
      }
      if (filters.difficulty) {
        query = query.eq('difficulty_id', filters.difficulty);
      }

      const { data, error } = await query
        .order('created_at', { ascending: false })
        .limit(50); // Limit search results

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return {
        questions: data || [],
        total: data?.length || 0,
        query: filters.query,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to search questions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private convertToCSV(data: any[]): string {
    if (!data || data.length === 0) return '';

    const headers = ['ID', 'Text', 'Explanation', 'Domain', 'Subdomain', 'Skill', 'Difficulty', 'Status'];
    const csvHeaders = headers.join(',');

    const csvRows = data.map(item => {
      return [
        item.id,
        `"${item.text?.replace(/"/g, '""') || ''}"`,
        `"${item.explanation?.replace(/"/g, '""') || ''}"`,
        item.domain_name || '',
        item.subdomain_name || '',
        item.skill_name || '',
        item.difficulty_name || '',
        item.status || '',
      ].join(',');
    });

    return [csvHeaders, ...csvRows].join('\n');
  }
}