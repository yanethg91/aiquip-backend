import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PaginationNt2Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  workshop?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  workOrderNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['OPEN', 'IN_PROCESS', 'FINISHED', 'INVOICED'])
  status?: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  startDateFrom?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  startDateTo?: string;
}
