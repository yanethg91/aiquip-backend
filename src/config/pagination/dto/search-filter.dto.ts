import { Field, InputType, Int } from '@nestjs/graphql';
import { IsString } from '@nestjs/class-validator';
import { AllowedOperation } from '../enums/operator.enum';

@InputType()
export class SearchFilter {
  @Field()
  @IsString()
  field: string;

  @Field(() => AllowedOperation)
  operation: AllowedOperation;

  @Field(() => [String] || [Int])
  values: string[] | number[];
}
