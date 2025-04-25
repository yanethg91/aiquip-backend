import { Field, ObjectType } from '@nestjs/graphql';
import { TechLowType } from '../entities/tech-low-type.entity';

@ObjectType()
export class PaginationTechLowTypeDto {
  @Field()
  count: number;

  @Field(() => [TechLowType])
  items: TechLowType[];
}
