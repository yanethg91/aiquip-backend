import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { InsuranceRate } from '../entities/insurance-rate.entity';
import { InsuranceRateDto } from '../dto/insurance-rate.dto';
import { CreateInsuranceRateInput } from '../dto/create-insurance-rate.input';
import { UpdateInsuranceRateInput } from '../dto/update-insurance-rate.input';

@Injectable()
export class InsuranceRateProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, InsuranceRate, InsuranceRateDto);
      createMap(mapper, CreateInsuranceRateInput, InsuranceRate);
      createMap(mapper, UpdateInsuranceRateInput, InsuranceRate);
    };
  }
}
