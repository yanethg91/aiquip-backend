import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { SalaryScaleDto } from './salary-scale.dto';

@ObjectType()
export class SalaryScalePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [SalaryScaleDto], { description: 'Lista de escalas salariales' })
  @AutoMap(() => [SalaryScaleDto])
  items: SalaryScaleDto[];
}
