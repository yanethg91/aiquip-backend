import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Depreciation } from './depreciation.entity';
import { DepreciationService } from './depreciation.service';
import { DepreciationResolver } from './depreciation.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Depreciation])],
  providers: [DepreciationService, DepreciationResolver],
  exports: [DepreciationService],
})
export class DepreciationModule {}
