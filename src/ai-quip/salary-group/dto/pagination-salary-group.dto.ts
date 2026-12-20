import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { SalaryGroupDto } from './salary-group.dto';

@ObjectType()
export class SalaryGroupPaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [SalaryGroupDto], { description: 'Lista de grupos salariales' })
  @AutoMap(() => [SalaryGroupDto])
  items: SalaryGroupDto[];
}
