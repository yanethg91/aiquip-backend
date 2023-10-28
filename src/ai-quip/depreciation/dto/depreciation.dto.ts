import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';

@ObjectType()
export class DepreciationDto {
  @Field(() => String, {
    description: 'Id de la Depreciacion',
  })
  @AutoMap()
  id: string;

  @Field(() => String, {
    description: 'Mes de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  month: string;

  @Field(() => String, {
    description: 'Año de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  year: string;

  @Field(() => Number, {
    description: 'Depreciacion',
    nullable: false,
  })
  @AutoMap()
  depreciation: number;

  @Field(() => Number, {
    description: 'Valor actual',
    nullable: false,
  })
  @AutoMap()
  currentValue: number;

  @Field(() => Equipment, {
    description: 'Provincia del Equipo',
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;
}
