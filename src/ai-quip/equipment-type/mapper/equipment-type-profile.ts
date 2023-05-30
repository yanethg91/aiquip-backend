import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateEquipmentTypeInput } from '../dto/create-equipment-type.input';
import { EquipmentTypeDto } from '../dto/equipment-type.dto';
import { UpdateEquipmentTypeInput } from '../dto/update-equipment-type.input';
import { EquipmentType } from '../entities/equipment-type.entity';

@Injectable()
export class EquipmentTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, EquipmentType, EquipmentTypeDto);
      createMap(mapper, EquipmentTypeDto, EquipmentType);
      createMap(mapper, CreateEquipmentTypeInput, EquipmentType);
      createMap(mapper, UpdateEquipmentTypeInput, EquipmentType);
    };
  }
}
