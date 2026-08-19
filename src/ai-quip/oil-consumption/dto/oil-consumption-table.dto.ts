import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionRangeDto } from './oil-consumption-range.dto';
import { ConsumptionTableType } from '../entities/consumption-table-type.enum';

@ObjectType()
export class OilConsumptionTableDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre de la tabla' })
  @AutoMap()
  name: string;

  @Field(() => ConsumptionTableType, { description: 'Tipo de tabla' })
  @AutoMap()
  type: ConsumptionTableType;

  @Field(() => [OilConsumptionRangeDto], { description: 'Rangos de consumo' })
  @AutoMap(() => [OilConsumptionRangeDto])
  ranges: OilConsumptionRangeDto[];
}
