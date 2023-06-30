import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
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
