import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Injectable()
export class TestsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async findAll(workspaceId: string, page = 1, limit = 10, status?: string) {
    try {
      const offset = (page - 1) * limit;
      
      let query = this.supabaseService.getClient()
        .from('frontend_tests')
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
        tests: data || [],
        pagination: {
          page,
          limit,
          total,
          pages,
        },
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch tests',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', parseInt(id))  // Use frontend ID
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }

      if (!data) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async create(testData: any, currentUserId: string, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        name: testData.title || testData.name,
        description: testData.description,
        category: testData.category || 'standard',
        status: testData.status || 'draft',
        duration: testData.duration || 60,
        passing_score: testData.passingScore || 70,
        below_passing_message: testData.belowPassingMessage,
        above_passing_message: testData.abovePassingMessage,
        generate_certificate: testData.generateCertificate || false,
        certificate_template_id: testData.certificateTemplateId,
        antifraud_settings: testData.antifraudSettings || {},
      };

      const { data, error } = await this.supabaseService.getClient()
        .from('tests')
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
          table_name: 'tests',
          uuid_id: data.id,
        }]);

      // Return frontend-compatible format by querying the view
      // Get the frontend_id from the mapping table first
      const { data: mappingData } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('frontend_id')
        .eq('table_name', 'tests')
        .eq('uuid_id', data.id)
        .single();

      if (!mappingData) {
        throw new HttpException(
          'Failed to retrieve frontend ID mapping',
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }

      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', mappingData.frontend_id)
        .single();

      // Handle question linking if questionIds provided
      if (testData.questionIds && Array.isArray(testData.questionIds) && testData.questionIds.length > 0) {
        // Map frontend question IDs to UUIDs
        const { data: questionMappings } = await this.supabaseService.getClient()
          .from('frontend_id_mapping')
          .select('frontend_id, uuid_id')
          .eq('table_name', 'questions')
          .in('frontend_id', testData.questionIds);

        if (questionMappings && questionMappings.length > 0) {
          // Update questions to link them to this test
          const questionUpdates = questionMappings.map(mapping => ({
            id: mapping.uuid_id,
            test_id: data.id,
            updated_at: new Date().toISOString()
          }));

          // Use upsert to update multiple records
          await this.supabaseService.getClient()
            .from('questions')
            .upsert(questionUpdates, { onConflict: 'id' });
        }
      }

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, testData: any, workspaceId: string) {
    try {
      // Map frontend fields to backend fields
      const backendData = {
        name: testData.title || testData.name,
        description: testData.description,
        category: testData.category,
        status: testData.status,
        duration: testData.duration,
        passing_score: testData.passingScore,
        below_passing_message: testData.belowPassingMessage,
        above_passing_message: testData.abovePassingMessage,
        generate_certificate: testData.generateCertificate,
        certificate_template_id: testData.certificateTemplateId,
        antifraud_settings: testData.antifraudSettings,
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
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('tests')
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
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update test',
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
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('tests')
        .delete()
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format
      return { id: parseInt(id) };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to delete test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async duplicate(testId: string, workspaceId: string, currentUserId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(testId))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Original test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      // Get original test
      const { data: originalTest, error: originalError } = await this.supabaseService.getClient()
        .from('tests')
        .select('*')
        .eq('id', uuid)
        .eq('workspace_id', workspaceId)
        .single();

      if (originalError || !originalTest) {
        throw new HttpException('Original test not found', HttpStatus.NOT_FOUND);
      }

      // Create duplicate test
      const duplicateData = {
        ...originalTest,
        name: `${originalTest.name} (Copy)`,
        id: undefined, // Remove ID to create new
        created_by: currentUserId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { data: newTest, error: createError } = await this.supabaseService.getClient()
        .from('tests')
        .insert([duplicateData])
        .select()
        .single();

      if (createError) {
        throw new HttpException(createError.message, HttpStatus.BAD_REQUEST);
      }

      // Create frontend ID mapping for the new test
      await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .insert([{
          table_name: 'tests',
          uuid_id: newTest.id,
        }]);

      // Get and duplicate questions
      const { data: questions, error: questionsError } = await this.supabaseService.getClient()
        .from('questions')
        .select('*')
        .eq('test_id', uuid)
        .eq('workspace_id', workspaceId);

      if (questionsError) {
        throw new HttpException(questionsError.message, HttpStatus.BAD_REQUEST);
      }

      if (questions && questions.length > 0) {
        const duplicateQuestions = questions.map(q => ({
          ...q,
          id: undefined,
          test_id: newTest.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }));

        await this.supabaseService.getClient()
          .from('questions')
          .insert(duplicateQuestions);
      }

      // Return frontend-compatible format
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', newTest.id)
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to duplicate test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async updateStatus(id: string, statusData: any, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(id))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('tests')
        .update({
          status: statusData.status,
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
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      // Return frontend-compatible format by querying the view
      const { data: frontendData } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      return frontendData;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update test status',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getQuestions(testId: string, workspaceId: string, page = 1, limit = 50) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(testId))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await this.supabaseService.getClient()
        .from('frontend_questions')
        .select('*', { count: 'exact' })
        .eq('workspace_id', workspaceId)
        .eq('test_id', uuid) // Filter by test UUID
        .range(offset, offset + limit - 1)
        .order('created_at', { ascending: true });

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
        error.message || 'Failed to fetch test questions',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addQuestion(testId: string, questionData: any, workspaceId: string) {
    try {
      // Map frontend test ID to UUID
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(testId))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('questions')
        .insert([{
          ...questionData,
          test_id: uuid,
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
        error.message || 'Failed to add question to test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async removeQuestion(testId: string, questionId: string, workspaceId: string) {
    try {
      // Map frontend test ID to UUID
      const { data: testMappingData, error: testMappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(testId))
        .single();

      if (testMappingError || !testMappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const testUuid = testMappingData.uuid_id;

      // Map frontend question ID to UUID
      const { data: questionMappingData, error: questionMappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'questions')
        .eq('frontend_id', parseInt(questionId))
        .single();

      if (questionMappingError || !questionMappingData) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      const questionUuid = questionMappingData.uuid_id;

      const { data, error } = await this.supabaseService.getClient()
        .from('questions')
        .delete()
        .eq('id', questionUuid)
        .eq('test_id', testUuid)
        .eq('workspace_id', workspaceId)
        .select()
        .single();

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      if (!data) {
        throw new HttpException('Question not found', HttpStatus.NOT_FOUND);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to remove question from test',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getStatistics(testId: string, workspaceId: string) {
    try {
      // First get the UUID from the frontend ID mapping
      const { data: mappingData, error: mappingError } = await this.supabaseService.getClient()
        .from('frontend_id_mapping')
        .select('uuid_id')
        .eq('table_name', 'tests')
        .eq('frontend_id', parseInt(testId))
        .single();

      if (mappingError || !mappingData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      const uuid = mappingData.uuid_id;

      // Get test statistics from analytics view
      const { data: testData } = await this.supabaseService.getClient()
        .from('frontend_tests')
        .select('*')
        .eq('id', parseInt(testId))
        .eq('workspace_id', workspaceId)
        .single();

      if (!testData) {
        throw new HttpException('Test not found', HttpStatus.NOT_FOUND);
      }

      // Get session statistics for this test
      const { data: sessionsData } = await this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('workspace_id', workspaceId);

      // Get participant results for sessions using this test
      const { data: resultsData } = await this.supabaseService.getClient()
        .from('frontend_participant_results')
        .select('*')
        .eq('workspace_id', workspaceId);

      const totalSessions = sessionsData?.length || 0;
      const totalParticipants = resultsData?.length || 0;
      const completedParticipants = resultsData?.filter(r => r.status === 'completed').length || 0;
      const averageScore = resultsData?.reduce((sum, r) => sum + (r.score || 0), 0) / (completedParticipants || 1) || 0;
      const passRate = completedParticipants > 0 ? (resultsData?.filter(r => r.passed).length || 0) / completedParticipants * 100 : 0;

      return {
        testId: parseInt(testId),
        totalSessions,
        totalParticipants,
        completedParticipants,
        averageScore: Math.round(averageScore * 100) / 100,
        passRate: Math.round(passRate * 100) / 100,
        questionsCount: testData.questions || 0,
        createdAt: testData.created_at,
        lastUsed: sessionsData?.[0]?.created_at || testData.created_at,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch test statistics',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}