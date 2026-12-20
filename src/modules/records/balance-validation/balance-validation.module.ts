import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceValidation } from './balance-validation.entity';
import { BalanceValidationService } from './balance-validation.service';
import { BalanceValidationResolver } from './balance-validation.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([BalanceValidation])],
  providers: [BalanceValidationService, BalanceValidationResolver],
  exports: [BalanceValidationService],
})
export class BalanceValidationModule {}
