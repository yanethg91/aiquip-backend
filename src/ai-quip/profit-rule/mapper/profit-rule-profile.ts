import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { ProfitRule } from '../entities/profit-rule.entity';
import { ProfitRuleDto } from '../dto/profit-rule.dto';
import { CreateProfitRuleInput } from '../dto/create-profit-rule.input';
import { UpdateProfitRuleInput } from '../dto/update-profit-rule.input';

@Injectable()
export class ProfitRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, ProfitRule, ProfitRuleDto);
      createMap(mapper, CreateProfitRuleInput, ProfitRule);
      createMap(mapper, UpdateProfitRuleInput, ProfitRule);
    };
  }
}
