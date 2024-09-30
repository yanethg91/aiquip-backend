import { NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { OperationRules } from '../../../config/rules/operation.rules';

@InputType()
export class CreateOperationInput {
  @Field(() => String, {
    description: 'Nombre completo la Operación.',
    nullable: OperationRules.nameNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(OperationRules.nameLength)
  @Validate(NotNumberStringValidator)
  name: string;
}
