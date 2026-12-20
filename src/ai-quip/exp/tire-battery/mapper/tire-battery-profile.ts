import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { TireBattery } from '../entities/tire-battery.entity';
import { TireBatteryDto } from '../dto/tire-battery.dto';
import { CreateTireBatteryInput } from '../dto/create-tire-battery.input';
import { UpdateTireBatteryInput } from '../dto/update-tire-battery.input';

@Injectable()
export class TireBatteryProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TireBattery, TireBatteryDto);
      createMap(mapper, TireBatteryDto, TireBattery);
      createMap(mapper, CreateTireBatteryInput, TireBattery);
      createMap(mapper, UpdateTireBatteryInput, TireBattery);
    };
  }
}
