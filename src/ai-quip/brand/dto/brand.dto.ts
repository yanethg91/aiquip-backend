import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { ModelDto } from '../../model/dto/model.dto';

@ObjectType()
export class BrandDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Brand id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la marca.',
  })
  @AutoMap()
  @Field(() => String)
  name: string;

  @Field(() => [ModelDto], { description: 'Modelos' })
  @AutoMap()
  models: ModelDto[];
}
