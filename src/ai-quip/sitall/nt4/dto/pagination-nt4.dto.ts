import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationNt4Dto extends PaginateArgs {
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
