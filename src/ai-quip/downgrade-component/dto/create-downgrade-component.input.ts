import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { DowngradeComponentRules } from '../../../config/rules/downgrade-component.rules';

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
    nullable: DowngradeComponentRules.descriptionNull,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentRules.descriptionLength)
  @IsNotEmpty()
  @IsString()
  description: string;
}
