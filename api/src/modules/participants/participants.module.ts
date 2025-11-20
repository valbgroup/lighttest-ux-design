import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ParticipantsController } from './participants.controller';
import { ParticipantsService } from './participants.service';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Module({
  imports: [JwtModule],
  controllers: [ParticipantsController],
  providers: [ParticipantsService, SupabaseService],
  exports: [ParticipantsService],
})
export class ParticipantsModule {}