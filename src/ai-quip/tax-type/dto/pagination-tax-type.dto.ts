import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { TaxTypeDto } from './tax-type.dto';

@ObjectType()
export class TaxTypePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [TaxTypeDto], { description: 'Lista de tipos de impuesto' })
  @AutoMap(() => [TaxTypeDto])
  items: TaxTypeDto[];
}
