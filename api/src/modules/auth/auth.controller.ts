import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from '../../services/auth/auth.service';
import { Public } from '../../common/guards/jwt-auth.guard';

import { IsEmail, IsString, MinLength, IsOptional, IsEnum, IsNotEmpty } from 'class-validator';

class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  organizationName: string;

  @IsEnum(['Education', 'Professional'])
  organizationProfile: 'Education' | 'Professional';

  @IsOptional()
  @IsString()
  planId?: string;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login user' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Login successful',
    schema: {
      example: {
        success: true,
        data: {
          user: {
            id: 'uuid',
            email: 'admin@example.com',
            firstName: 'John',
            lastName: 'Doe',
            workspaceId: 'uuid',
          },
          accessToken: 'jwt_token',
          workspace: {
            id: 'uuid',
            name: 'Acme Corp',
            profile: 'Professional',
          },
        },
        message: 'Login successful',
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Invalid credentials',
  })
  async login(@Body(new ValidationPipe({ transform: true, whitelist: true })) loginDto: LoginDto) {
    return this.authService.login(loginDto.email, loginDto.password);
  }

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register new user' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Registration successful',
    schema: {
      example: {
        success: true,
        data: {
          user: {
            id: 'uuid',
            email: 'admin@example.com',
            firstName: 'John',
            lastName: 'Doe',
          },
          workspace: {
            id: 'uuid',
            name: 'Acme Corp',
            profile: 'Professional',
          },
          accessToken: 'jwt_token',
        },
        message: 'Registration successful',
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Validation error',
  })
  async register(@Body(new ValidationPipe({ transform: true, whitelist: true })) registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Logout successful',
    schema: {
      example: {
        success: true,
        message: 'Logout successful',
      },
    },
  })
  async logout() {
    // For now, just return success
    // In a real implementation, you might want to blacklist the token
    return { message: 'Logout successful' };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Token refreshed',
    schema: {
      example: {
        success: true,
        data: {
          accessToken: 'new_jwt_token',
        },
        message: 'Token refreshed',
      },
    },
  })
  async refresh(@Body('refreshToken') refreshToken: string) {
    // For now, just return a placeholder
    // In a real implementation, validate the refresh token and issue a new access token
    return { accessToken: 'new_jwt_token' };
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request password reset' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Password reset email sent',
    schema: {
      example: {
        success: true,
        message: 'Password reset email sent',
      },
    },
  })
  async forgotPassword(@Body('email') email: string) {
    // For now, just return success
    // In a real implementation, send password reset email
    return { message: 'Password reset email sent' };
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reset password with token' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Password reset successful',
    schema: {
      example: {
        success: true,
        message: 'Password reset successful',
      },
    },
  })
  async resetPassword(
    @Body('token') token: string,
    @Body('newPassword') newPassword: string,
  ) {
    // For now, just return success
    // In a real implementation, validate the token and update the password
    return { message: 'Password reset successful' };
  }

  @Public()
  @Post('verify-email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify email address' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Email verification successful',
    schema: {
      example: {
        success: true,
        message: 'Email verification successful',
      },
    },
  })
  async verifyEmail(@Body('token') token: string) {
    // For now, just return success
    // In a real implementation, verify the email token
    return { message: 'Email verification successful' };
  }
}