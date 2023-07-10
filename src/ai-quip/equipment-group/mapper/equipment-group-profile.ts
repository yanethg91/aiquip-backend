import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateEquipmentGroupInput } from '../dto/create-equipment-group.input';
import { EquipmentGroupDto } from '../dto/equipment-group.dto';
import { UpdateEquipmentGroupInput } from '../dto/update-equipment-group.input';
import { EquipmentGroup } from '../entities/equipment-group.entity';

@Injectable()
export class EquipmentGroupProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, EquipmentGroup, EquipmentGroupDto);
      createMap(mapper, EquipmentGroupDto, EquipmentGroup);
      createMap(mapper, CreateEquipmentGroupInput, EquipmentGroup);
      createMap(mapper, UpdateEquipmentGroupInput, EquipmentGroup);
    };
  }
}
