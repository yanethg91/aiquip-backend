import { Mapper, createMap } from '@automapper/core';
import { Mtp42Record } from '../entities/mtp4-2.entity';
import { Mtp42Dto } from '../dto/mtp4-2.dto';

export const mtp42Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp42Record, Mtp42Dto);
};
