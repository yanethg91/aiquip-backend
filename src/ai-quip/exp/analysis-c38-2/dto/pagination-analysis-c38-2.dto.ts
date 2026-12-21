import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';

@InputType()
export class PaginationAnalysisC38_2Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  year?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  month?: string;
}
