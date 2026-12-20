import { Mapper, createMap } from '@automapper/core';
import { Nt3OrderRegister } from '../entities/nt3.entity';
import { Nt3Dto } from '../dto/nt3.dto';

export const nt3Profile = (mapper: Mapper) => {
  createMap(mapper, Nt3OrderRegister, Nt3Dto);
};
