import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceFreezeModule } from '../balance-calculations/balance-freeze.module';
import { BalanceMechanization } from './balance-mechanization.entity';
import { BalanceMechanizationService } from './balance-mechanization.service';
import { BalanceMechanizationResolver } from './balance-mechanization.resolver';

@Module({
  imports: [BalanceFreezeModule, TypeOrmModule.forFeature([BalanceMechanization])],
  providers: [BalanceMechanizationService, BalanceMechanizationResolver],
  exports: [BalanceMechanizationService],
})
export class BalanceMechanizationModule {}
