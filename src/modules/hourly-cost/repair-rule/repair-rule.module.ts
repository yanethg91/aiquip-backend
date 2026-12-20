import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepairRule } from './repair-rule.entity';
import { RepairRuleService } from './repair-rule.service';
import { RepairRuleResolver } from './repair-rule.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([RepairRule])],
  providers: [RepairRuleService, RepairRuleResolver],
  exports: [RepairRuleService],
})
export class RepairRuleModule {}
