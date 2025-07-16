import { NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  Validate,
} from 'class-validator';
import { Country } from '../../../ai-quip/country/entities/country.entity';
import { ProvinceRules } from '../../../config/rules/province.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class CreateProvinceInput {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Province id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({ description: 'Nombre completo de la provincia.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(ProvinceRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;

  @Field(() => String, { description: 'País', nullable: true })
  @AutoMap()
  country: Country;
}
