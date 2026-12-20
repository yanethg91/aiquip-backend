import { Mapper, createMap } from '@automapper/core';
import { Mtp8SparePart } from '../entities/mtp8.entity';
import { Mtp8Dto } from '../dto/mtp8.dto';

export const mtp8Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp8SparePart, Mtp8Dto);
};
