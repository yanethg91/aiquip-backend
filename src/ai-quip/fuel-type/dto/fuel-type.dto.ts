import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class FuelTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('FuelType id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre',
  })
  @AutoMap()
  name: string;
}
