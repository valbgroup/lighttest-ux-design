import { Injectable, CanActivate, ExecutionContext, Logger } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { WorkspaceGuard } from './workspace.guard';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger(AuthGuard.name);

  constructor(
    private jwtAuthGuard: JwtAuthGuard,
    private rolesGuard: RolesGuard,
    private workspaceGuard: WorkspaceGuard,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    this.logger.log('Starting authentication chain...');

    try {
      // Step 1: JWT Authentication
      const jwtValid = await this.jwtAuthGuard.canActivate(context);
      if (!jwtValid) {
        this.logger.warn('JWT authentication failed');
        return false;
      }
      this.logger.log('JWT authentication passed');

      // Step 2: Role-based Authorization
      const rolesValid = await this.rolesGuard.canActivate(context);
      if (!rolesValid) {
        this.logger.warn('Role-based authorization failed');
        return false;
      }
      this.logger.log('Role-based authorization passed');

      // Step 3: Workspace-based Multi-tenancy
      const workspaceValid = await this.workspaceGuard.canActivate(context);
      if (!workspaceValid) {
        this.logger.warn('Workspace authorization failed');
        return false;
      }
      this.logger.log('Workspace authorization passed');

      this.logger.log('All authentication checks passed');
      return true;
    } catch (error) {
      this.logger.error(`Authentication chain failed: ${error.message}`);
      throw error;
    }
  }
}