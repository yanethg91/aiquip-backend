import { Injectable } from '@nestjs/common';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { createMap, Mapper, MappingProfile } from '@automapper/core';
import { SocialChargeRule } from '../entities/social-charge-rule.entity';
import { SocialChargeRuleDto } from '../dto/social-charge-rule.dto';
import { CreateSocialChargeRuleInput } from '../dto/create-social-charge-rule.input';
import { UpdateSocialChargeRuleInput } from '../dto/update-social-charge-rule.input';

@Injectable()
export class SocialChargeRuleProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  get profile(): MappingProfile {
    return (mapper) => {
      createMap(mapper, SocialChargeRule, SocialChargeRuleDto);
      createMap(mapper, CreateSocialChargeRuleInput, SocialChargeRule);
      createMap(mapper, UpdateSocialChargeRuleInput, SocialChargeRule);
    };
  }
}
