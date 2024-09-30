import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';
import { CreateBrandInput } from './create-brand.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { BrandRules } from '../../../config/rules/brand.rules';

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
  @Field(() => String)
  name?: string;
}
