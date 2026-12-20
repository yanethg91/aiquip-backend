import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { TaxType } from '../entities/tax-type.entity';
import { TaxTypeDto } from '../dto/tax-type.dto';
import { CreateTaxTypeInput } from '../dto/create-tax-type.input';
import { UpdateTaxTypeInput } from '../dto/update-tax-type.input';

@Injectable()
export class TaxTypeProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TaxType, TaxTypeDto);
      createMap(mapper, CreateTaxTypeInput, TaxType);
      createMap(mapper, UpdateTaxTypeInput, TaxType);
    };
  }
}
