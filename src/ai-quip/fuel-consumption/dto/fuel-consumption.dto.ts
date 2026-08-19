import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';

@ObjectType()
export class FuelConsumptionDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field({ description: 'Descripción' })
  @AutoMap()
  description: string;

  @Field(() => EquipmentType, { description: 'Tipo de equipo' })
  @AutoMap()
  equipmentType: EquipmentType;

  @Field(() => Float, { description: 'Valor de consumo' })
  @AutoMap()
  consumptionValue: number;
}
