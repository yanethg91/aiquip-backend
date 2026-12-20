import { Mapper, createMap } from '@automapper/core';
import { Nt1Reception } from '../entities/nt1.entity';
import { Nt1Dto } from '../dto/nt1.dto';

export const nt1Profile = (mapper: Mapper) => {
  createMap(mapper, Nt1Reception, Nt1Dto);
};
