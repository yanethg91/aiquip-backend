import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { TechnicalStateRules } from 'src/config/rules/technical-state.rules';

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
