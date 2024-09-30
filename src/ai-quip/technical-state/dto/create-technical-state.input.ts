import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { TechnicalStateRules } from '../../../config/rules/technical-state.rules';

@InputType()
export class CreateTechnicalStateInput {
  @Field({
    description: 'Nombre completo del estado técnico',
    nullable: TechnicalStateRules.nameNull,
  })
  @AutoMap()
  @MaxLength(TechnicalStateRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Siglas del estado técnico.',
    nullable: TechnicalStateRules.initialsNull,
  })
  @AutoMap()
  @MaxLength(TechnicalStateRules.initialsLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  initials: string;
}
