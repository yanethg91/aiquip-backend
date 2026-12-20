import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { InsuranceRateDto } from './insurance-rate.dto';

@ObjectType()
export class InsuranceRatePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [InsuranceRateDto], { description: 'Lista de tasas de seguro' })
  @AutoMap(() => [InsuranceRateDto])
  items: InsuranceRateDto[];
}
