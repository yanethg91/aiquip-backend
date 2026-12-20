import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationMtp10Dto extends PaginateArgs {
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
  @IsEnum(['PENDING', 'SENT', 'EXECUTED', 'CANCELLED'])
  status?: 'PENDING' | 'SENT' | 'EXECUTED' | 'CANCELLED';

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  plannedDateFrom?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  plannedDateTo?: string;
}
