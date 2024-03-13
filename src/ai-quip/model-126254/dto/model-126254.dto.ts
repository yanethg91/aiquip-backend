import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { UomDto } from '../../uom/dto/uom.dto';

@ObjectType()
export class Model126254Dto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model-126254 id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Descripción',
  })
  @AutoMap()
  descripption: string;

  @Field(() => UomDto, { description: 'UM' })
  @AutoMap()
  uom: UomDto;
}
