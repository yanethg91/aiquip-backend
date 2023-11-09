import { Field, ObjectType } from '@nestjs/graphql';
import { OperationDto } from './operatiom.dtos';

@ObjectType()
export class OperationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [OperationDto])
  items: OperationDto[];
}
