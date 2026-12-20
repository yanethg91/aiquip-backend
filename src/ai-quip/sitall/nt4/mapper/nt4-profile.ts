import { Mapper, createMap } from '@automapper/core';
import { Nt4ProductionOrder } from '../entities/nt4.entity';
import { Nt4Dto } from '../dto/nt4.dto';

export const nt4Profile = (mapper: Mapper) => {
  createMap(mapper, Nt4ProductionOrder, Nt4Dto);
};
