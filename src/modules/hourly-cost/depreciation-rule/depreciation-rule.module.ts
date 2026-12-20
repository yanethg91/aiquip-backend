import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepreciationRule } from './depreciation-rule.entity';
import { DepreciationRuleService } from './depreciation-rule.service';
import { DepreciationRuleResolver } from './depreciation-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([DepreciationRule])],
  providers: [DepreciationRuleService, DepreciationRuleResolver],
  exports: [DepreciationRuleService],
})
export class DepreciationRuleModule {}
