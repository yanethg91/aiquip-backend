import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { OilCostRule } from '../entities/oil-cost-rule.entity';
import { OilCostRuleDto } from '../dto/oil-cost-rule.dto';
import { CreateOilCostRuleInput } from '../dto/create-oil-cost-rule.input';
import { UpdateOilCostRuleInput } from '../dto/update-oil-cost-rule.input';

@Injectable()
export class OilCostRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, OilCostRule, OilCostRuleDto);
      createMap(mapper, CreateOilCostRuleInput, OilCostRule);
      createMap(mapper, UpdateOilCostRuleInput, OilCostRule);
    };
  }
}
