import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { MaxLength, IsNotEmpty, IsString, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { DowngradeComponentStateRules } from 'src/config/rules/downgrade-component-state.rules';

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
