import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { BrandRules } from 'src/config/rules/brand.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class BrandDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Brand id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la marca.',
    nullable: BrandRules.nameNull,
  })
  @AutoMap()
  name: string;
}
