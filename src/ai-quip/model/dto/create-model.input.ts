import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import {
  MaxLength,
  IsNotEmpty,
  IsString,
  Validate,
  IsUUID,
} from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { StringToNumberValidator } from 'src/config/custom-class-validators/string-to-number.validator';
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
