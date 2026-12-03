import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { EquipmentHourlyCostProfileDto } from './equipment-hourly-cost-profile.dto';

@ObjectType()
export class EquipmentHourlyCostProfilePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [EquipmentHourlyCostProfileDto], {
    description: 'Lista de perfiles de tarifa horaria',
  })
  @AutoMap(() => [EquipmentHourlyCostProfileDto])
  items: EquipmentHourlyCostProfileDto[];
}
