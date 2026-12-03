import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { CapitalCostRule } from '../entities/capital-cost-rule.entity';
import { CapitalCostRuleDto } from '../dto/capital-cost-rule.dto';
import { CreateCapitalCostRuleInput } from '../dto/create-capital-cost-rule.input';
import { UpdateCapitalCostRuleInput } from '../dto/update-capital-cost-rule.input';

@Injectable()
export class CapitalCostRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, CapitalCostRule, CapitalCostRuleDto);
      createMap(mapper, CreateCapitalCostRuleInput, CapitalCostRule);
      createMap(mapper, UpdateCapitalCostRuleInput, CapitalCostRule);
    };
  }
}
