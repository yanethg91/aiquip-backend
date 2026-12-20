import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { PriceParameter } from '../entities/price-parameter.entity';
import { PriceParameterDto } from '../dto/price-parameter.dto';
import { CreatePriceParameterInput } from '../dto/create-price-parameter.input';
import { UpdatePriceParameterInput } from '../dto/update-price-parameter.input';

@Injectable()
export class PriceParameterProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, PriceParameter, PriceParameterDto);
      createMap(mapper, CreatePriceParameterInput, PriceParameter);
      createMap(mapper, UpdatePriceParameterInput, PriceParameter);
    };
  }
}
