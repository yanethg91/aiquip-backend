import { Field, InputType } from '@nestjs/graphql';
import { IsString } from '@nestjs/class-validator';
import { AllowedOperation } from '../enums/operator.enum';

@InputType()
export class Table {
  @Field()
  @IsString()
  from: string;

  @Field()
  @IsString()
  alias: string;

  @Field()
  @IsString()
  parentField: string;

  @Field()
  @IsString()
  joinTableField: string;

  @Field()
  @IsString()
  mainTableField: string;
}

@InputType()
export class ParentFilter {
  @Field()
  @IsString()
  parent: string;

  @Field()
  talbe: Table;
}
