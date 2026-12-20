import { Mapper, createMap } from '@automapper/core';
import { BalanceModel1 } from '../entities/balance-model1.entity';
import { BalanceModel1Dto } from '../dto/balance-model1.dto';

export const balanceModel1Profile = (mapper: Mapper) => {
  createMap(mapper, BalanceModel1, BalanceModel1Dto);
};
