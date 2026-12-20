import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Tariff } from '../entities/tariff.entity';
import { TariffDto } from '../dto/tariff.dto';
import { CreateTariffInput } from '../dto/create-tariff.input';
import { UpdateTariffInput } from '../dto/update-tariff.input';

@Injectable()
export class TariffProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Tariff, TariffDto);
      createMap(mapper, TariffDto, Tariff);
      createMap(mapper, CreateTariffInput, Tariff);
      createMap(mapper, UpdateTariffInput, Tariff);
    };
  }
}
