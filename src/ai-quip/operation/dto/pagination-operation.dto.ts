import { Field, ObjectType } from '@nestjs/graphql';
import { OperationDto } from './operation.dtos';

@ObjectType()
export class OperationPaginationDtoOut {
  @Field()
  count: number;

  @Field(() => [OperationDto])
  items: OperationDto[];
}
