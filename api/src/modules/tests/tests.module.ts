import { Module } from '@nestjs/common';
import { TestsController } from './tests.controller';
import { TestsService } from './tests.service';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Module({
  controllers: [TestsController],
  providers: [TestsService, SupabaseService],
  exports: [TestsService],
})
export class TestsModule {}