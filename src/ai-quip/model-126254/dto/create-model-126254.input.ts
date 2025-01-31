import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { Uom } from '../../uom/entities/uom.entity';
import { Model126254Rules } from '../../../config/rules/model-126254.rules';

@InputType()
export class CreateModel126254Input {
  //Item
  @Field({
    description: Model126254Rules.itemDescription,
    nullable: Model126254Rules.itemNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  item: string;

  //Description
  @Field({
    description: Model126254Rules.descriptionDescription,
    nullable: Model126254Rules.descriptionNull,
  })
  @AutoMap()
  @MaxLength(Model126254Rules.descriptionLength)
  @IsNotEmpty()
  @IsString()
  description: string;

  //UM
  @Field(() => String, {
    description: Model126254Rules.umDescription,
    nullable: Model126254Rules.umNull,
  })
  @AutoMap()
  @IsUUID()
  uom: Uom;
}
