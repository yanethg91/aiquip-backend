import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocialChargeRule } from './entities/social-charge-rule.entity';
import { SocialChargeRuleService } from './social-charge-rule.service';
import { SocialChargeRuleResolver } from './social-charge-rule.resolver';
import { SocialChargeRuleProfile } from './mapper/social-charge-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([SocialChargeRule])],
  providers: [
    SocialChargeRuleService,
    SocialChargeRuleResolver,
    SocialChargeRuleProfile,
  ],
  exports: [SocialChargeRuleService],
})
export class SocialChargeRuleModule {}
