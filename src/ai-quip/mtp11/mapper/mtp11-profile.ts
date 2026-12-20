import { Mapper, createMap } from '@automapper/core';
import { Mtp11FuelLogbook } from '../entities/mtp11.entity';
import { Mtp11Dto } from '../dto/mtp11.dto';

export const mtp11Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp11FuelLogbook, Mtp11Dto);
};
