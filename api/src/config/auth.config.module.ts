import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from '../services/auth/auth.service';
import { SupabaseService } from '../services/supabase/supabase.service';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN') as any || '7d',
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [AuthService, SupabaseService],
  exports: [AuthService, JwtModule],
})
export class AuthConfigModule {}