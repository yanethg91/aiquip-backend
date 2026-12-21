import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationMtp1Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  planYear?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['DRAFT', 'APPROVED', 'EXECUTED'])
  status?: 'DRAFT' | 'APPROVED' | 'EXECUTED';
}
