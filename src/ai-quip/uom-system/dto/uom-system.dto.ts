import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/common/util/messages/general.messages';
import { Uom } from 'src/ms-unidades-de-medida/uom/entities/uom.entity';
import { IsNotEmpty, IsUUID } from 'class-validator';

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
