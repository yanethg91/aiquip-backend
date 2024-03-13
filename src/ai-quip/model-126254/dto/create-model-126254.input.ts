import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';
import { Uom } from '../../uom/entities/uom.entity';

@InputType()
export class CreateModel126254Input {
  @Field({
    description: 'Descripción',
    nullable: false,
  })
  @AutoMap()
  @MaxLength(250)
  @IsNotEmpty()
  @IsString()
  descripption: string;

  @Field(() => String, { description: 'UM', nullable: false })
  @AutoMap()
  @IsUUID()
  uom: Uom;
}
