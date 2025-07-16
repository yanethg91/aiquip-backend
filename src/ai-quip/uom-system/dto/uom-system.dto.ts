import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@ObjectType()
export class UomSystemDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('UomSystem id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => String, {
    description: 'UOM System name column',
  })
  @AutoMap()
  name: string;

  @Field(() => String, {
    description: 'UOM System initials column',
    nullable: true,
    defaultValue: '',
  })
  @AutoMap()
  initials?: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: true,
    defaultValue: '',
  })
  @AutoMap()
  description?: string;

  @Field(() => [Uom], { nullable: true })
  @AutoMap()
  uuom?: Uom[];
}
