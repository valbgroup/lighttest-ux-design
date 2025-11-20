import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // Handle paginated responses
        if (data && typeof data === 'object' && 'data' in data && 'pagination' in data) {
          return {
            success: true,
            data: data.data,
            message: data.message || 'Operation successful',
            pagination: data.pagination,
          };
        }

        // Handle array responses that should be paginated
        if (Array.isArray(data)) {
          return {
            success: true,
            data: data,
            message: 'Operation successful',
          };
        }

        // Handle single object responses
        return {
          success: true,
          data: data,
          message: 'Operation successful',
        };
      }),
    );
  }
}