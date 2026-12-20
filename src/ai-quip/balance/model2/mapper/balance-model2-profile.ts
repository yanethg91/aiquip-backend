import { Mapper, createMap } from '@automapper/core';
import { BalanceModel2 } from '../entities/balance-model2.entity';
import { BalanceModel2Dto } from '../dto/balance-model2.dto';

export const balanceModel2Profile = (mapper: Mapper) => {
  createMap(mapper, BalanceModel2, BalanceModel2Dto);
};
