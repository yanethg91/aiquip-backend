import { SearchFilter } from './search-filter.dto';
import { Field, InputType, createUnionType, Int } from '@nestjs/graphql';
import { Sorting } from './sorting.dto';
import { IsString } from '@nestjs/class-validator';
import { AllowedOperation } from '../enums/operator.enum';

export const FILTER_OPERATION_UNION = createUnionType({
  name: 'FILTER_OPERATION_UNION',
  types: () => [SearchFilter, Sorting] as const,
});

@InputType()
export class FilterOperation {
  @Field(() => FilterOperation, { nullable: true })
  leftOperation: FilterOperation;

  @Field(() => FilterOperation, { nullable: true })
  rightOperation: FilterOperation;

  @Field({ nullable: true })
  operationUnion: 'and' | 'or';

  @Field({ nullable: true })
  @IsString()
  field: string;

  @Field(() => AllowedOperation, { nullable: true })
  operation: AllowedOperation;

  @Field(() => [String] || [Int], { nullable: true })
  values: string[] | number[];
}
