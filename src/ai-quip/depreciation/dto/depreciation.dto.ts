import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';

@ObjectType()
export class DepreciationDto {
  @Field(() => String, {
    description: 'Id de la Depreciacion',
  })
  @AutoMap()
  id: string;

  @Field(() => Number, {
    description: 'Valor inicial',
    nullable: false,
  })
  @AutoMap()
  initialValue: number;

  @Field(() => Number, {
    description: 'Valor contable',
    nullable: false,
  })
  @AutoMap()
  bookValue: number;

  @Field(() => Number, {
    description: 'Tasa a depreciar',
    nullable: false,
  })
  @AutoMap()
  rateDepreciation: number;

  @Field(() => Number, {
    description: 'Depreciación acumulada',
    nullable: false,
  })
  @AutoMap()
  accumulatedDepreciation: number;

  @Field(() => Number, {
    description: 'Valor residual',
    nullable: false,
  })
  @AutoMap()
  residualValue: number;

  @Field(() => String, {
    description: 'Equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentId: string;

  @Field({
    description: 'Equipo',
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;
}
