import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationNt1Dto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  workOrderNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['RECEIVED', 'IN_PROCESS', 'DELIVERED'])
  status?: 'RECEIVED' | 'IN_PROCESS' | 'DELIVERED';

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  receptionDateFrom?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  receptionDateTo?: string;
}
