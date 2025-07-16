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
import { CountryRules } from '../../../config/rules/country.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class CreateCountryInput {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Country id'),
  })
  @AutoMap()
  @IsUUID()
  id: string;

  @Field({ description: 'Codigo del país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(CountryRules.codeLength)
  code: string;

  @Field({ description: 'Codigo iso del país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(CountryRules.codeLength)
  codeIsoAlpha3: string;

  @Field({ description: 'Nombre completo de país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(CountryRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;
}
