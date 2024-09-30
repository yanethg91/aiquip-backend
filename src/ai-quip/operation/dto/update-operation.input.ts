import { NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsUUID,
  MaxLength,
  Validate,
  ValidateIf,
} from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { OperationRules } from '../../../config/rules/operation.rules';

@InputType()
export class UpdateOperationInput {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Operation id'),
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  id: string;

  @Field({
    nullable: true,
    description: 'Nombre completo de la Operación',
  })
  @AutoMap()
  @MaxLength(OperationRules.nameLength)
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined && value !== null)
  name?: string;
}
