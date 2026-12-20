import { Field, InputType, Int } from '@nestjs/graphql';
import { IsString, IsNumber, MaxLength } from 'class-validator';

@InputType()
export class CreateIndicatorDashboardInput {
  @Field()
  @IsString()
  @MaxLength(10)
  indicatorCode: string;

  @Field(() => Int)
  @IsNumber()
  value: number;

  @Field()
  @IsString()
  @MaxLength(20)
  period: string;

  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;
}
