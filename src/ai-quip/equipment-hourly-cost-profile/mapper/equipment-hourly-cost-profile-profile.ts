import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { EquipmentHourlyCostProfile } from '../entities/equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfilePartida } from '../entities/equipment-hourly-cost-profile-partida.entity';
import { EquipmentHourlyCostProfileDto } from '../dto/equipment-hourly-cost-profile.dto';
import { EquipmentHourlyCostProfilePartidaDto } from '../dto/equipment-hourly-cost-profile-partida.dto';
import {
  CreateEquipmentHourlyCostProfileInput,
  CreatePartidaInput,
} from '../dto/create-equipment-hourly-cost-profile.input';
import { UpdateEquipmentHourlyCostProfileInput } from '../dto/update-equipment-hourly-cost-profile.input';

@Injectable()
export class EquipmentHourlyCostProfileProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(
        mapper,
        EquipmentHourlyCostProfile,
        EquipmentHourlyCostProfileDto,
      );
      createMap(
        mapper,
        CreateEquipmentHourlyCostProfileInput,
        EquipmentHourlyCostProfile,
      );
      createMap(
        mapper,
        UpdateEquipmentHourlyCostProfileInput,
        EquipmentHourlyCostProfile,
      );
      createMap(
        mapper,
        EquipmentHourlyCostProfilePartida,
        EquipmentHourlyCostProfilePartidaDto,
      );
      createMap(mapper, CreatePartidaInput, EquipmentHourlyCostProfilePartida);
    };
  }
}
