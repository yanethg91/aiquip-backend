import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';
import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PaginationNt3Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  workshop?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  workOrderNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['OPEN', 'IN_PROCESS', 'FINISHED', 'INVOICED'])
  status?: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';
}
