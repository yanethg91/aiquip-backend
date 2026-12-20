import { Mapper, createMap } from '@automapper/core';
import { Mtp10Warning } from '../entities/mtp10.entity';
import { Mtp10Dto } from '../dto/mtp10.dto';

export const mtp10Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp10Warning, Mtp10Dto);
};
