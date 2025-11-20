import { Injectable, HttpException, HttpStatus, ForbiddenException } from '@nestjs/common';
import { SupabaseService } from '../../services/supabase/supabase.service';
import { JWTPayload } from '../../common/decorators/current-user.decorator';

@Injectable()
export class AnalyticsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async getDashboardStats(user: JWTPayload) {
    // Check if user has access to this workspace
    if (!this.hasWorkspaceAccess(user)) {
      throw new ForbiddenException('You do not have access to this workspace');
    }
    try {
      const { data, error } = await this.supabaseService.getClient()
        .rpc('get_workspace_dashboard_stats', { workspace_id: user.workspaceId });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch dashboard stats',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getTestAnalytics(user: JWTPayload, testId?: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('frontend_sessions')
        .select('*')
        .eq('workspace_id', user.workspaceId);

      if (testId) {
        query = query.eq('test_id', testId);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return this.calculateTestAnalytics(data || []);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch test analytics',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getParticipantAnalytics(user: JWTPayload, participantId?: string) {
    try {
      let query = this.supabaseService.getClient()
        .from('frontend_participants')
        .select('*')
        .eq('workspace_id', user.workspaceId);

      if (participantId) {
        query = query.eq('id', participantId);
      }

      const { data, error } = await query;

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return this.calculateParticipantAnalytics(data || []);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch participant analytics',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getWorkspaceAnalytics(user: JWTPayload) {
    try {
      const { data, error } = await this.supabaseService.getClient()
        .rpc('get_workspace_analytics', { workspace_id: user.workspaceId });

      if (error) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch workspace analytics',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private calculateTestAnalytics(sessions: any[]) {
    const totalSessions = sessions.length;
    const completedSessions = sessions.filter(s => s.status === 'completed').length;
    const averageScore = sessions.reduce((sum, s) => sum + (s.average_score || 0), 0) / totalSessions;
    const passRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;

    return {
      totalSessions,
      completedSessions,
      averageScore: Math.round(averageScore * 100) / 100,
      passRate: Math.round(passRate * 100) / 100,
      sessions,
    };
  }

  private calculateParticipantAnalytics(participants: any[]) {
    const totalParticipants = participants.length;
    const activeParticipants = participants.filter(p => p.status === 'active').length;
    const averageScore = participants.reduce((sum, p) => sum + (p.score || 0), 0) / totalParticipants;

    return {
      totalParticipants,
      activeParticipants,
      averageScore: Math.round(averageScore * 100) / 100,
      participants,
    };
  }

  private hasWorkspaceAccess(user: JWTPayload): boolean {
    return !!user.workspaceId;
  }
}