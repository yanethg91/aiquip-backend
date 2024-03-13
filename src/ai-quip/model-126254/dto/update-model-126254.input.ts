import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { Uom } from '../../uom/entities/uom.entity';
import { CreateModel126254Input } from './create-model-126254.input';

@InputType()
export class UpdateModel126254Input extends PartialType(
  CreateModel126254Input,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Model 126254 id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Descripción',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(250)
  descripption?: string;

  @Field(() => String, { description: 'Um', nullable: true })
  @AutoMap()
  @IsUUID()
  uom?: Uom;
}
