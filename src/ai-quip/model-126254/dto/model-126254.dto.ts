import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { UomDto } from '../../uom/dto/uom.dto';
import { Model126254Rules } from '../../../config/rules/model-126254.rules';

@ObjectType()
export class Model126254Dto {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model-126254 id'),
  })
  @AutoMap()
  id: string;

  //Item
  @Field({
    description: Model126254Rules.itemDescription,
    nullable: Model126254Rules.itemNull,
  })
  @AutoMap()
  item: string;

  //Description
  @Field({
    description: Model126254Rules.descriptionDescription,
    nullable: Model126254Rules.descriptionNull,
  })
  @AutoMap()
  description: string;

  //UM
  @Field(() => UomDto, {
    description: Model126254Rules.umDescription,
    nullable: Model126254Rules.umNull,
  })
  @AutoMap()
  uom: UomDto;
}
