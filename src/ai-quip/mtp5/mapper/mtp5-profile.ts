import { Mapper, createMap } from '@automapper/core';
import { Mtp5Aggregate } from '../entities/mtp5.entity';
import { Mtp5Dto } from '../dto/mtp5.dto';

export const mtp5Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp5Aggregate, Mtp5Dto);
};
