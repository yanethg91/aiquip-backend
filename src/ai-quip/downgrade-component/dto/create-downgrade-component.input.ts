import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { MaxLength, IsNotEmpty, IsString, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { DowngradeComponentRules } from 'src/config/rules/downgrade-component.rules';

@InputType()
export class CreateDowngradeComponentInput {
  @Field({
    description: 'Nombre completo del componente de baja.',
    nullable: DowngradeComponentRules.nameNull,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Descripcion del componente de baja.',
    nullable: DowngradeComponentRules.descriptNull,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentRules.descriptLength)
  @IsNotEmpty()
  @IsString()
  descript: string;
}
