import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { BrandDto } from '../../brand/dto/brand.dto';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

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
  @Field(() => String)
  name: string;

  @Field({
    description: 'Código del modelo.',
  })
  @AutoMap()
  code: string;

  @Field(() => BrandDto, { description: 'Marca' })
  @AutoMap()
  brand: BrandDto;
}
