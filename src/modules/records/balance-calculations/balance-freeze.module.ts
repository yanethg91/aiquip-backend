import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceValidation } from '../balance-validation/balance-validation.entity';
import { BalanceFreezeService } from './balance-freeze.service';

/**
 * RF-BAL-14: módulo del guard de congelado del balance. Se importa desde
 * balance-model1/2, balance-c39 y balance-mechanization para que sus
 * create/update/remove rechacen operaciones sobre años certificados.
 */
@Module({
  imports: [TypeOrmModule.forFeature([BalanceValidation])],
  providers: [BalanceFreezeService],
  exports: [BalanceFreezeService],
})
export class BalanceFreezeModule {}
