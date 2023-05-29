import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { GeneralMessages } from 'src/config/util/messages/general.messages';

@ObjectType()
export class ModelDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo del modelo.',
  })
  @AutoMap()
  name: string;

  @Field({
    description: 'Código del modelo.',
  })
  @AutoMap()
  code: string;

  @Field(() => Brand, { description: 'Marca' })
  @AutoMap()
  brand: Brand;
}
