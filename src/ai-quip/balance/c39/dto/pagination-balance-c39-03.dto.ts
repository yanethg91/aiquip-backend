import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength, IsEnum } from 'class-validator';

@InputType()
export class PaginationBalanceC3903Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  entityCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  year?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['SOBRA', 'FALTA', 'RG', 'REPOSICION', 'INCREMENTO'])
  solution?: 'SOBRA' | 'FALTA' | 'RG' | 'REPOSICION' | 'INCREMENTO';
}
