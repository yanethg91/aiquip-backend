import { Mapper, createMap } from '@automapper/core';
import { Mtp13TireBattery } from '../entities/mtp13.entity';
import { Mtp13Dto } from '../dto/mtp13.dto';

export const mtp13Profile = (mapper: Mapper) => {
  createMap(mapper, Mtp13TireBattery, Mtp13Dto);
};
