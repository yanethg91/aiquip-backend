import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';
import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PaginationNt4Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  workshop?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  period?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['PLANNED', 'IN_PROGRESS', 'COMPLETED'])
  status?: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
}
