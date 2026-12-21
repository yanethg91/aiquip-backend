import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export class InsumoPriceDto {
  @Field(() => String, { description: 'ID' })
  @AutoMap()
  id: string;

  @Field(() => Float, { description: 'Valor del precio' })
  @AutoMap()
  price: number;

  @Field(() => String, { description: 'Fecha desde la cual rige' })
  @AutoMap()
  startDate: string;

  @Field(() => Boolean, { description: 'Es precio vigente' })
  @AutoMap()
  isCurrent: boolean;
}
