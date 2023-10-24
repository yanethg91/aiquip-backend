import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateEquipmentInput } from '../dto/create-equipment.input';
import { EquipmentDto } from '../dto/equipment.dto';
import { UpdateEquipmentInput } from '../dto/update-equipment.input';
import { Equipment } from '../entities/equipment.entity';

@Injectable()
export class EquipmentProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Equipment, EquipmentDto);
      createMap(mapper, EquipmentDto, Equipment);
      createMap(mapper, CreateEquipmentInput, Equipment);
      createMap(mapper, UpdateEquipmentInput, Equipment);
    };
  }
}
