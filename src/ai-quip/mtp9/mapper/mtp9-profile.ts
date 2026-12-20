import { Mapper, createMap } from '@automapper/core';
import { Mtp9MonthlyReport } from '../entities/mtp9.entity';
import { Mtp9Dto } from '../dto/mtp9.dto';

export const mtp9Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp9MonthlyReport, Mtp9Dto);
};
