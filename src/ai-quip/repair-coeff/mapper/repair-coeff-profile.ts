import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { RepairCoeff } from '../entities/repair-coeff.entity';
import { RepairCoeffDto } from '../dto/repair-coeff.dto';
import { CreateRepairCoeffInput } from '../dto/create-repair-coeff.input';
import { UpdateRepairCoeffInput } from '../dto/update-repair-coeff.input';

@Injectable()
export class RepairCoeffProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, RepairCoeff, RepairCoeffDto);
      createMap(mapper, CreateRepairCoeffInput, RepairCoeff);
      createMap(mapper, UpdateRepairCoeffInput, RepairCoeff);
    };
  }
}
