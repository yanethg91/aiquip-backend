import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDepreciation } from './entities/inv-depreciation.entity';
import { InvDepreciationService } from './inv-depreciation.service';
import { InvDepreciationResolver } from './inv-depreciation.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvDepreciation])],
  providers: [InvDepreciationService, InvDepreciationResolver],
  exports: [InvDepreciationService],
})
export class InvDepreciationModule {}
