import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocialChargeRule } from './social-charge-rule.entity';
import { SocialChargeRuleService } from './social-charge-rule.service';
import { SocialChargeRuleResolver } from './social-charge-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([SocialChargeRule])],
  providers: [SocialChargeRuleService, SocialChargeRuleResolver],
  exports: [SocialChargeRuleService],
})
export class SocialChargeRuleModule {}
