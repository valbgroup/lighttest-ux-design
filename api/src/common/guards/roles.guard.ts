import { Injectable, CanActivate, ExecutionContext, ForbiddenException, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SupabaseService } from '../../services/supabase/supabase.service';
import { IS_PUBLIC_KEY } from './jwt-auth.guard';

export type Role = 'super_admin' | 'admin' | 'professor' | 'content_creator' | 'supervisor' | 'participant' | 'business_admin';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger(RolesGuard.name);

  constructor(
    private reflector: Reflector,
    private supabaseService: SupabaseService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check if the route is public (no authentication required)
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      this.logger.log('Public route - skipping role check');
      return true;
    }

    const requiredRoles = this.reflector.get<Role[]>('roles', context.getHandler());
    
    if (!requiredRoles) {
      return true; // No roles required
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      this.logger.warn('No user found in request');
      throw new ForbiddenException('User not found');
    }

    try {
      // Check if user has any of the required roles
      const hasRequiredRole = await this.checkUserRoles(user.sub, requiredRoles);
      
      if (!hasRequiredRole) {
        this.logger.warn(`User ${user.email} does not have required roles: ${requiredRoles.join(', ')}`);
        throw new ForbiddenException('Insufficient permissions');
      }

      this.logger.log(`User ${user.email} has required role for access`);
      return true;
    } catch (error) {
      this.logger.error(`Role check failed: ${error.message}`);
      throw new ForbiddenException('Permission check failed');
    }
  }

  private async checkUserRoles(userId: string, requiredRoles: Role[]): Promise<boolean> {
    // Check each required role
    for (const role of requiredRoles) {
      const hasRole = await this.supabaseService.hasRole(userId, role);
      if (hasRole) {
        return true;
      }
    }
    
    return false;
  }
}

// Decorator for specifying required roles
export const Roles = (...roles: Role[]) => {
  return (target: any, key?: string, descriptor?: PropertyDescriptor) => {
    if (descriptor) {
      Reflect.defineMetadata('roles', roles, descriptor.value);
    } else {
      Reflect.defineMetadata('roles', roles, target);
    }
  };
};