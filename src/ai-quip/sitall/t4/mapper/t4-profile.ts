import { Mapper, createMap } from '@automapper/core';
import { T4Tag } from '../entities/t4.entity';
import { T4Dto } from '../dto/t4.dto';

export const t4Profile = (mapper: Mapper) => {
  createMap(mapper, T4Tag, T4Dto);
};
