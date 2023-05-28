import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { StringToNumberValidator } from 'src/config/custom-class-validators/string-to-number.validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateModelInput } from './create-model.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateModelInput extends PartialType(CreateModelInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({
    description: 'Nombre completo del modelo.',
    nullable: true,
  })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({
    description: 'Nombre completo del modelo.',
    nullable: true,
  })
  @AutoMap()
  @Validate(StringToNumberValidator)
  code: string;

  @Field(() => Brand, { description: 'Marca', nullable: true })
  @AutoMap()
  brand: Brand;
}
