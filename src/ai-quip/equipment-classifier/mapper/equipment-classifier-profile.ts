import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { CreateEquipmentClassifierInput } from '../dto/create-equipment-classifier.input';
import { EquipmentClassifierDto } from '../dto/equipment-classifier.dto';
import { UpdateEquipmentClassifierInput } from '../dto/update-equipment-classifier.input';
import { EquipmentClassifier } from '../entities/equipment-classifier.entity';

@Injectable()
export class EquipmentClassifierProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, EquipmentClassifier, EquipmentClassifierDto);
      createMap(mapper, EquipmentClassifierDto, EquipmentClassifier);
      createMap(mapper, CreateEquipmentClassifierInput, EquipmentClassifier);
      createMap(mapper, UpdateEquipmentClassifierInput, EquipmentClassifier);
    };
  }
}
