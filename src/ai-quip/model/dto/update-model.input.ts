import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { StringToNumberValidator } from 'src/config/custom-class-validators/string-to-number.validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateModelInput } from './create-model.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { ModelRules } from 'src/config/rules/model.rules';

@InputType()
export class UpdateModelInput extends PartialType(CreateModelInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del modelo.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(ModelRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Nombre completo del modelo.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(ModelRules.codeLength)
  @Validate(StringToNumberValidator)
  code?: string;

  @Field(() => String, { description: 'Marca', nullable: true })
  @AutoMap()
  @IsUUID()
  brand?: Brand;
}
