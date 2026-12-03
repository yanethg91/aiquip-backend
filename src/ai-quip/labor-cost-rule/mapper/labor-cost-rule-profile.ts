import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { LaborCostRule } from '../entities/labor-cost-rule.entity';
import { LaborCostRuleDto } from '../dto/labor-cost-rule.dto';
import { CreateLaborCostRuleInput } from '../dto/create-labor-cost-rule.input';
import { UpdateLaborCostRuleInput } from '../dto/update-labor-cost-rule.input';

@Injectable()
export class LaborCostRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, LaborCostRule, LaborCostRuleDto);
      createMap(mapper, CreateLaborCostRuleInput, LaborCostRule);
      createMap(mapper, UpdateLaborCostRuleInput, LaborCostRule);
    };
  }
}
