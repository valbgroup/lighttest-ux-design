import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

export interface JWTPayload {
  sub: string;
  email: string;
  workspaceId?: string;
  role?: string;
  iat?: number;
  exp?: number;
}

interface RequestWithUser extends Request {
  user?: JWTPayload;
}

export const CurrentUser = createParamDecorator(
  (data: keyof JWTPayload | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;
    
    if (!user) {
      return null;
    }
    
    return data ? user[data] : user;
  },
);

export const GetUser = CurrentUser;