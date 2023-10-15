import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { Injectable } from '@nestjs/common';
import { Country } from '../entities/country.entity';
import { CountryDto } from '../dto/country.dto';

@Injectable()
export class CountryProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, Country, CountryDto);
      createMap(mapper, CountryDto, Country);
    };
  }
}
