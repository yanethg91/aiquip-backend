import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { DowngradeComponentStateRules } from '../../../config/rules/downgrade-component-state.rules';

@InputType()
export class CreateDowngradeComponentStateInput {
  @Field({
    description: 'Nombre completo del estado del componente de baja.',
    nullable: DowngradeComponentStateRules.nameNull,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentStateRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;
}
