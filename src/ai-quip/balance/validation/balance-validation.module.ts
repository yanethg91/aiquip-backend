import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BalanceValidation } from './entities/balance-validation.entity';
import { BalanceModel1 } from '../model1/entities/balance-model1.entity';
import { BalanceModel2 } from '../model2/entities/balance-model2.entity';
import { BalanceValidationService } from './balance-validation.service';
import { BalanceValidationResolver } from './balance-validation.resolver';

@Module({
  imports: [
    TypeOrmModule.forFeature([BalanceValidation, BalanceModel1, BalanceModel2]),
  ],
  providers: [BalanceValidationService, BalanceValidationResolver],
  exports: [BalanceValidationService],
})
export class BalanceValidationModule {}
