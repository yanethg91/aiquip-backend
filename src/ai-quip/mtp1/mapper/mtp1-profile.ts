import { Mapper, createMap } from '@automapper/core';
import { Mtp1AnnualPlan } from '../entities/mtp1.entity';
import { Mtp1Dto } from '../dto/mtp1.dto';

export const mtp1Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp1AnnualPlan, Mtp1Dto);
};
