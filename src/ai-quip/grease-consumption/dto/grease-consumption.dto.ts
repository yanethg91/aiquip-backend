import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';

@ObjectType()
export class GreaseConsumptionDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field(() => EquipmentType, { description: 'Tipo de equipo' })
  @AutoMap()
  equipmentType: EquipmentType;

  @Field(() => Float, { description: 'Consumo < 100 HP' })
  @AutoMap()
  consumptionUnder100: number;

  @Field(() => Float, { description: 'Consumo 100-150 HP' })
  @AutoMap()
  consumption100to150: number;

  @Field(() => Float, { description: 'Consumo 150-200 HP' })
  @AutoMap()
  consumption150to200: number;

  @Field(() => Float, { description: 'Consumo > 200 HP' })
  @AutoMap()
  consumptionOver200: number;
}
