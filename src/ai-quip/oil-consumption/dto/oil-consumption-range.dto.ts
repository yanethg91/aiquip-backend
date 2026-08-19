import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class OilConsumptionRangeDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field(() => Float, { description: 'Potencia inferior' })
  @AutoMap()
  powerInferior: number;

  @Field(() => Float, { description: 'Potencia superior' })
  @AutoMap()
  powerSuperior: number;

  @Field(() => Float, { description: 'Consumo' })
  @AutoMap()
  consumptionValue: number;
}
