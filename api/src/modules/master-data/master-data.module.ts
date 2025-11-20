import { Module } from '@nestjs/common';
import { MasterDataController } from './master-data.controller';
import { MasterDataService } from './master-data.service';
import { SupabaseService } from '../../services/supabase/supabase.service';

@Module({
  controllers: [MasterDataController],
  providers: [MasterDataService, SupabaseService],
  exports: [MasterDataService],
})
export class MasterDataModule {}