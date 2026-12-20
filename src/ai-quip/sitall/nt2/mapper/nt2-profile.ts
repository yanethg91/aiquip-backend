import { Mapper, createMap } from '@automapper/core';
import { Nt2WorkOrder } from '../entities/nt2.entity';
import { Nt2Dto } from '../dto/nt2.dto';

export const nt2Profile = (mapper: Mapper) => {
  createMap(mapper, Nt2WorkOrder, Nt2Dto);
};
