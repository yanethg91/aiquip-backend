import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { CurrentSituationRules } from '../../../config/rules/current-situation.rules';

@InputType()
export class CreateCurrentSituationInput {
  @Field({
    description: 'Nombre completo de la situación.',
    nullable: CurrentSituationRules.nameNull,
  })
  @AutoMap()
  @MaxLength(CurrentSituationRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Siglas de la situación.',
    nullable: CurrentSituationRules.initialsNull,
  })
  @AutoMap()
  @MaxLength(CurrentSituationRules.initialsLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  initials: string;
}
