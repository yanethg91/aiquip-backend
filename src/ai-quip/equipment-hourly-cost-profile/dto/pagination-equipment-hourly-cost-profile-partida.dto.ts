import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { EquipmentHourlyCostProfilePartidaDto } from './equipment-hourly-cost-profile-partida.dto';

@ObjectType()
export class EquipmentHourlyCostProfilePartidaPaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [EquipmentHourlyCostProfilePartidaDto], {
    description: 'Lista de partidas de tarifa horaria',
  })
  @AutoMap(() => [EquipmentHourlyCostProfilePartidaDto])
  items: EquipmentHourlyCostProfilePartidaDto[];
}
