import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepairRule } from './entities/repair-rule.entity';
import { RepairRuleService } from './repair-rule.service';
import { RepairRuleResolver } from './repair-rule.resolver';
import { RepairRuleProfile } from './mapper/repair-rule-profile';

@Module({
  imports: [TypeOrmModule.forFeature([RepairRule])],
  providers: [RepairRuleService, RepairRuleResolver, RepairRuleProfile],
  exports: [RepairRuleService],
})
export class RepairRuleModule {}
