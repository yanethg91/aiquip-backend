import { Field, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionTableDto } from './oil-consumption-table.dto';

@ObjectType()
export class OilConsumptionTablePaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [OilConsumptionTableDto])
  @AutoMap(() => [OilConsumptionTableDto])
  items: OilConsumptionTableDto[];
}
