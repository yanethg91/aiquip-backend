import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateBrandInput } from './create-brand.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { BrandRules } from 'src/config/rules/brand.rules';

@InputType()
export class UpdateBrandInput extends PartialType(CreateBrandInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Brand id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({ description: 'Nombre completo de la marca.', nullable: true })
  @AutoMap()
  @MaxLength(BrandRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;
}
