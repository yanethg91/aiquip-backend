import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { RepairRule } from '../entities/repair-rule.entity';
import { RepairRuleDto } from '../dto/repair-rule.dto';
import { CreateRepairRuleInput } from '../dto/create-repair-rule.input';
import { UpdateRepairRuleInput } from '../dto/update-repair-rule.input';

@Injectable()
export class RepairRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, RepairRule, RepairRuleDto);
      createMap(mapper, CreateRepairRuleInput, RepairRule);
      createMap(mapper, UpdateRepairRuleInput, RepairRule);
    };
  }
}
