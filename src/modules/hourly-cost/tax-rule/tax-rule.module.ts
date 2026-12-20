import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaxRule } from './tax-rule.entity';
import { TaxRuleService } from './tax-rule.service';
import { TaxRuleResolver } from './tax-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([TaxRule])],
  providers: [TaxRuleService, TaxRuleResolver],
  exports: [TaxRuleService],
})
export class TaxRuleModule {}
