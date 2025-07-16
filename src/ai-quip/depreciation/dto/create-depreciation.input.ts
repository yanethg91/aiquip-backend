import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class CreateDepreciationInput {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Depreciation id'),
    nullable: true,
  })
  @AutoMap()
  id?: string;

  @Field(() => Number, {
    description: 'Valor inicial',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  initialValue: number;

  @Field(() => Number, {
    description: 'Valor contable',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  bookValue: number;

  @Field(() => Number, {
    description: 'Tasa a depreciar',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  rateDepreciation: number;

  @Field(() => Number, {
    description: 'Depreciación acumulada',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  accumulatedDepreciation: number;

  @Field(() => Number, {
    description: 'Valor residual',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  residualValue: number;

  @Field(() => String, {
    description: 'Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  equipment: Equipment;

  @Field(() => String, {
    description: 'ID del equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  equipmentId: string;
}
