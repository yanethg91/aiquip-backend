import { Mapper, createMap } from '@automapper/core';
import { Mtp6DailyControl } from '../entities/mtp6.entity';
import { Mtp6Dto } from '../dto/mtp6.dto';

export const mtp6Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp6DailyControl, Mtp6Dto);
};
