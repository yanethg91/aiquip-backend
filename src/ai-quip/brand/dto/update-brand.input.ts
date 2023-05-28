import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateBrandInput } from './create-brand.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateBrandInput extends PartialType(CreateBrandInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Brand id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo de la marca.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  name?: string;
}
