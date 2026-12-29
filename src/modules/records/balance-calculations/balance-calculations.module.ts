import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceModel1 } from '../balance-model1/balance-model1.entity';
import { BalanceModel2 } from '../balance-model2/balance-model2.entity';
import { BalanceC39 } from '../balance-c39/balance-c39.entity';
import { BalanceValidation } from '../balance-validation/balance-validation.entity';
import { BalanceMechanization } from '../balance-mechanization/balance-mechanization.entity';
import { BalanceFreezeModule } from './balance-freeze.module';
import { BalanceCalculationsService } from './balance-calculations.service';
import { BalanceCalculationsResolver } from './balance-calculations.resolver';

/**
 * RF-BAL-02/03/04/05/06/07/08/09/10/11/14: cálculos del balance anual —
 * totales del Modelo 1, proyección del Modelo 2, validaciones cruzadas V1-V4
 * y congelado del balance certificado.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([BalanceModel1, BalanceModel2, BalanceC39, BalanceValidation, BalanceMechanization]),
    BalanceFreezeModule,
  ],
  providers: [BalanceCalculationsService, BalanceCalculationsResolver],
  exports: [BalanceCalculationsService],
})
export class BalanceCalculationsModule {}
