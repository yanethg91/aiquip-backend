import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { FuelCostRule } from '../entities/fuel-cost-rule.entity';
import { FuelCostRuleDto } from '../dto/fuel-cost-rule.dto';
import { CreateFuelCostRuleInput } from '../dto/create-fuel-cost-rule.input';
import { UpdateFuelCostRuleInput } from '../dto/update-fuel-cost-rule.input';

@Injectable()
export class FuelCostRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, FuelCostRule, FuelCostRuleDto);
      createMap(mapper, CreateFuelCostRuleInput, FuelCostRule);
      createMap(mapper, UpdateFuelCostRuleInput, FuelCostRule);
    };
  }
}
