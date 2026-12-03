import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { DepreciationRule } from '../entities/depreciation-rule.entity';
import { DepreciationRuleDto } from '../dto/depreciation-rule.dto';
import { CreateDepreciationRuleInput } from '../dto/create-depreciation-rule.input';
import { UpdateDepreciationRuleInput } from '../dto/update-depreciation-rule.input';

@Injectable()
export class DepreciationRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, DepreciationRule, DepreciationRuleDto);
      createMap(mapper, CreateDepreciationRuleInput, DepreciationRule);
      createMap(mapper, UpdateDepreciationRuleInput, DepreciationRule);
    };
  }
}
