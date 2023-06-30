import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  Validate,
} from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { ModelRules } from 'src/config/rules/model.rules';

@InputType()
export class CreateModelInput {
  @Field({
    description: 'Nombre completo del modelo.',
    nullable: ModelRules.nameNull,
  })
  @AutoMap()
  @MaxLength(ModelRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Nombre completo del modelo.',
    nullable: ModelRules.codeNull,
  })
  @AutoMap()
  @MaxLength(ModelRules.codeLength)
  @IsNotEmpty()
  @IsString()
  @Validate(StringToNumberValidator)
  code: string;

  @Field(() => String, { description: 'Marca', nullable: ModelRules.brandNull })
  @AutoMap()
  @IsUUID()
  brand: Brand;
}
