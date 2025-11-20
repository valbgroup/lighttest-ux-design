import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { SessionsController } from './sessions.controller';
import { SessionsService } from './sessions.service';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Module({
  imports: [JwtModule],
  controllers: [SessionsController],
  providers: [SessionsService, SupabaseService],
  exports: [SessionsService],
})
export class SessionsModule {}