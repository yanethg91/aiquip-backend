import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { Uom } from '../../uom/entities/uom.entity';
import { CreateModel126254Input } from './create-model-126254.input';
import { Model126254Rules } from '../../../config/rules/model-126254.rules';

@InputType()
export class UpdateModel126254Input extends PartialType(
  CreateModel126254Input,
) {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model126254_id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  //Item
  @Field({
    description: Model126254Rules.itemDescription,
    nullable: Model126254Rules.itemNull,
  })
  @AutoMap()
  item?: string;

  //Description
  @Field({
    description: Model126254Rules.descriptionDescription,
    nullable: Model126254Rules.descriptionNull,
  })
  @AutoMap()
  @MaxLength(Model126254Rules.descriptionLength)
  description?: string;

  //UM
  @Field(() => String, {
    description: Model126254Rules.umDescription,
    nullable: Model126254Rules.umNull,
  })
  @AutoMap()
  @IsUUID()
  uom?: Uom;
}
