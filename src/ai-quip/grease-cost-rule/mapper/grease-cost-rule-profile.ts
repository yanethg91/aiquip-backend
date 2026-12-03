import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { GreaseCostRule } from '../entities/grease-cost-rule.entity';
import { GreaseCostRuleDto } from '../dto/grease-cost-rule.dto';
import { CreateGreaseCostRuleInput } from '../dto/create-grease-cost-rule.input';
import { UpdateGreaseCostRuleInput } from '../dto/update-grease-cost-rule.input';

@Injectable()
export class GreaseCostRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, GreaseCostRule, GreaseCostRuleDto);
      createMap(mapper, CreateGreaseCostRuleInput, GreaseCostRule);
      createMap(mapper, UpdateGreaseCostRuleInput, GreaseCostRule);
    };
  }
}
