import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceMechanization } from './balance-mechanization.entity';
import { BalanceMechanizationService } from './balance-mechanization.service';
import { BalanceMechanizationResolver } from './balance-mechanization.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([BalanceMechanization])],
  providers: [BalanceMechanizationService, BalanceMechanizationResolver],
  exports: [BalanceMechanizationService],
})
export class BalanceMechanizationModule {}
