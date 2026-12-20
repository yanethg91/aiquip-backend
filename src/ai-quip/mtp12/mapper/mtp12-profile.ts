import { Mapper, createMap } from '@automapper/core';
import { Mtp12Norm } from '../entities/mtp12.entity';
import { Mtp12Dto } from '../dto/mtp12.dto';

export const mtp12Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp12Norm, Mtp12Dto);
};
