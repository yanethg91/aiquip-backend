import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { ConsumptionOilType } from '../entities/oil-consumption-table.entity';
import { OilConsumptionRangeDto } from './oil-consumption-range.dto';

@ObjectType()
export class OilConsumptionTableDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  name: string;

  @Field(() => ConsumptionOilType)
  @AutoMap()
  consumptionType: ConsumptionOilType;

  @Field({ nullable: true })
  @AutoMap()
  description: string;

  @Field(() => Float, { nullable: true })
  @AutoMap()
  initialPower: number;

  @Field(() => Float, { nullable: true })
  @AutoMap()
  powerRange: number;

  @Field(() => [OilConsumptionRangeDto], { nullable: true })
  @AutoMap(() => [OilConsumptionRangeDto])
  ranges: OilConsumptionRangeDto[];
}
