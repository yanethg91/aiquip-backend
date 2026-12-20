import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepreciationRule } from './entities/depreciation-rule.entity';
import { DepreciationRuleService } from './depreciation-rule.service';
import { DepreciationRuleResolver } from './depreciation-rule.resolver';
import { DepreciationRuleProfile } from './mapper/depreciation-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([DepreciationRule])],
  providers: [
    DepreciationRuleService,
    DepreciationRuleResolver,
    DepreciationRuleProfile,
  ],
  exports: [DepreciationRuleService],
})
export class DepreciationRuleModule {}
