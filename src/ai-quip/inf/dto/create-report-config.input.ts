import { Field, InputType } from '@nestjs/graphql';
import { IsString, IsOptional, IsJSON, MaxLength } from 'class-validator';

@InputType()
export class CreateReportConfigInput {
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
  reportType: string;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  selectedFields?: string[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsJSON()
  criteria?: any;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsJSON()
  ordering?: any;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsJSON()
  filters?: any;
}
