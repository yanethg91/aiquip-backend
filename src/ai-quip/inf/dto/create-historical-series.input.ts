import { Field, InputType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateHistoricalSeriesInput {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field()
  @IsString()
  @MaxLength(10)
  periodType: string;

  @Field()
  @IsString()
  @MaxLength(50)
  seriesType: string;

  @Field(() => String)
  values: any;
}
