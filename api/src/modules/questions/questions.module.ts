import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { QuestionsController } from './questions.controller';
import { QuestionsService } from './questions.service';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Module({
  imports: [JwtModule],
  controllers: [QuestionsController],
  providers: [QuestionsService, SupabaseService],
  exports: [QuestionsService],
})
export class QuestionsModule {}