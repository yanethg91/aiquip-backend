import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class OilConsumptionRangeDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  consumptionTableId: string;

  @Field(() => Float)
  @AutoMap()
  powerInferior: number;

  @Field(() => Float)
  @AutoMap()
  powerSuperior: number;

  @Field(() => Float)
  @AutoMap()
  consumptionValue: number;
}
