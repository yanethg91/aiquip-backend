import { Mapper, createMap } from '@automapper/core';
import { InvEquipment } from '../entities/inv-equipment.entity';
import { InvEquipmentDto } from '../dto/inv-equipment.dto';

export const invEquipmentProfile = (mapper: Mapper) => {
  createMap(mapper, InvEquipment, InvEquipmentDto);
};
