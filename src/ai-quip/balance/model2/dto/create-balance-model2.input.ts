import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateBalanceModel2Input {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field()
  @IsEnum(['PREVIOUS', 'BASE', 'PLAN'])
  columnType: 'PREVIOUS' | 'BASE' | 'PLAN';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f1?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f2?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f3?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f4?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f5?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f6?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f7?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f8?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f9?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f10?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f11?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f12?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f13?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f14?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f15?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f16?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f17?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f18?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f19?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f20?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f21?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f22?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f23?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f24?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f25?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f26?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f27?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f28?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f29?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f30?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f31?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f32?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  f33?: number;
}
