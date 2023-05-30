import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { MaxLength, IsNotEmpty, IsString, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { BrandRules } from 'src/config/rules/brand.rules';

@InputType()
export class CreateBrandInput {
  @Field({
    description: 'Nombre completo de la marca.',
    nullable: BrandRules.nameNull,
  })
  @AutoMap()
  @MaxLength(BrandRules.nameLength)
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;
}
