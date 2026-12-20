import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { SalaryScale } from '../entities/salary-scale.entity';
import { SalaryScaleDto } from '../dto/salary-scale.dto';
import { CreateSalaryScaleInput } from '../dto/create-salary-scale.input';
import { UpdateSalaryScaleInput } from '../dto/update-salary-scale.input';

@Injectable()
export class SalaryScaleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, SalaryScale, SalaryScaleDto);
      createMap(mapper, CreateSalaryScaleInput, SalaryScale);
      createMap(mapper, UpdateSalaryScaleInput, SalaryScale);
    };
  }
}
