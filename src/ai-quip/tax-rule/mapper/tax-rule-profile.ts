import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { TaxRule } from '../entities/tax-rule.entity';
import { TaxRuleDto } from '../dto/tax-rule.dto';
import { CreateTaxRuleInput } from '../dto/create-tax-rule.input';
import { UpdateTaxRuleInput } from '../dto/update-tax-rule.input';

@Injectable()
export class TaxRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, TaxRule, TaxRuleDto);
      createMap(mapper, CreateTaxRuleInput, TaxRule);
      createMap(mapper, UpdateTaxRuleInput, TaxRule);
    };
  }
}
