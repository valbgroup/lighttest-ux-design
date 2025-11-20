import { Injectable, CanActivate, ExecutionContext, ForbiddenException, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SupabaseService } from '../../services/supabase/supabase.service';
import { IS_PUBLIC_KEY } from './jwt-auth.guard';

@Injectable()
export class WorkspaceGuard implements CanActivate {
  private readonly logger = new Logger(WorkspaceGuard.name);

  constructor(
    private reflector: Reflector,
    private supabaseService: SupabaseService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const skipWorkspaceCheck = this.reflector.get<boolean>('skipWorkspaceCheck', context.getHandler());
    
    if (skipWorkspaceCheck) {
      return true; // Skip workspace check for this route
    }

    // Check if the route is public (no authentication required)
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      this.logger.log('Public route - skipping workspace check');
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const workspaceId = this.extractWorkspaceId(request);

    if (!user) {
      this.logger.warn('No user found in request');
      throw new ForbiddenException('User not found');
    }

    try {
      // If workspace ID is provided in request, verify user has access to it
      if (workspaceId) {
        const hasAccess = await this.checkWorkspaceAccess(user.sub, workspaceId);
        
        if (!hasAccess) {
          this.logger.warn(`User ${user.email} does not have access to workspace ${workspaceId}`);
          throw new ForbiddenException('Access denied to workspace');
        }

        // Add workspace ID to request for use in controllers
        request.workspaceId = workspaceId;
      } else {
        // If no workspace ID provided, use user's default workspace
        const userWorkspaceId = await this.supabaseService.getUserWorkspace(user.sub);
        
        if (!userWorkspaceId) {
          this.logger.warn(`User ${user.email} is not assigned to any workspace`);
          throw new ForbiddenException('No workspace assigned to user');
        }

        request.workspaceId = userWorkspaceId;
      }

      this.logger.log(`Workspace access granted for user ${user.email} to workspace ${request.workspaceId}`);
      return true;
    } catch (error) {
      this.logger.error(`Workspace access check failed: ${error.message}`);
      throw new ForbiddenException('Workspace access check failed');
    }
  }

  private extractWorkspaceId(request: any): string | null {
    // Check multiple sources for workspace ID
    // 1. Request headers
    const headerWorkspaceId = request.headers['x-workspace-id'];
    if (headerWorkspaceId) {
      return headerWorkspaceId;
    }

    // 2. Request body
    const bodyWorkspaceId = request.body?.workspaceId;
    if (bodyWorkspaceId) {
      return bodyWorkspaceId;
    }

    // 3. Query parameters
    const queryWorkspaceId = request.query?.workspaceId;
    if (queryWorkspaceId) {
      return queryWorkspaceId;
    }

    // 4. Route parameters
    const paramWorkspaceId = request.params?.workspaceId;
    if (paramWorkspaceId) {
      return paramWorkspaceId;
    }

    return null;
  }

  private async checkWorkspaceAccess(userId: string, workspaceId: string): Promise<boolean> {
    try {
      // Check if user is a member of the workspace
      const { data, error } = await this.supabaseService
        .getClient()
        .from('workspace_users')
        .select('id')
        .eq('user_id', userId)
        .eq('workspace_id', workspaceId)
        .single();

      if (error) {
        return false;
      }

      return !!data;
    } catch (error) {
      this.logger.error(`Error checking workspace access: ${error.message}`);
      return false;
    }
  }
}

// Decorator to skip workspace check
export const SkipWorkspaceCheck = () => {
  return (target: any, key?: string, descriptor?: PropertyDescriptor) => {
    if (descriptor) {
      Reflect.defineMetadata('skipWorkspaceCheck', true, descriptor.value);
    } else {
      Reflect.defineMetadata('skipWorkspaceCheck', true, target);
    }
  };
};