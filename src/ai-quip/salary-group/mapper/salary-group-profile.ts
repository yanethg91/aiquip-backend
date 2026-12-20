import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { SalaryGroup } from '../entities/salary-group.entity';
import { SalaryGroupDto } from '../dto/salary-group.dto';
import { CreateSalaryGroupInput } from '../dto/create-salary-group.input';
import { UpdateSalaryGroupInput } from '../dto/update-salary-group.input';

@Injectable()
export class SalaryGroupProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, SalaryGroup, SalaryGroupDto);
      createMap(mapper, CreateSalaryGroupInput, SalaryGroup);
      createMap(mapper, UpdateSalaryGroupInput, SalaryGroup);
    };
  }
}
