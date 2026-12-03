import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaxRule } from './entities/tax-rule.entity';
import { TaxRuleService } from './tax-rule.service';
import { TaxRuleResolver } from './tax-rule.resolver';
import { TaxRuleProfile } from './mapper/tax-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([TaxRule])],
  providers: [TaxRuleService, TaxRuleResolver, TaxRuleProfile],
  exports: [TaxRuleService],
})
export class TaxRuleModule {}
