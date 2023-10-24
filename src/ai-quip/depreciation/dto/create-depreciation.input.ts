import { AutoMap } from '@automapper/classes';
import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';

@InputType()
export class CreateDepreciationInput {
  @Field(() => String, {
    description: 'Mes de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  month: string;

  @Field(() => String, {
    description: 'Año de la depreciacion',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  year: string;

  @Field(() => Number, {
    description: 'Depreciacion',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  depreciation: number;

  @Field(() => Number, {
    description: 'Valor actual',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  currentValue: number;

  @Field(() => Equipment, {
    description: 'Provincia del Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  equipment: Equipment;
}
