import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

@InputType()
export class ReportInput {
  @Field()
  @IsNotEmpty()
  @IsString()
  fileName: string;

  @Field({ nullable: true })
  @IsOptional()
  data?: string;
}
