import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { PersonPositionRules } from '../../../config/rules/person-position.rules';

@InputType()
export class CreatePersonPositionInput {
  @Field({
    description: 'Nombre completo de la persona.',
    nullable: PersonPositionRules.nameNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @MaxLength(PersonPositionRules.nameLength)
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: PersonPositionRules.positionNull,
  })
  @AutoMap()
  @MaxLength(PersonPositionRules.positionLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  position: string;

  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Field({
    description: 'Entidad del usuario logueado en el front.',
    nullable: true,
  })
  legalPersonId: string;
}
