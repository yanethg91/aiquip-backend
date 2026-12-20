import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationMtp9Dto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['MTL', 'MTPD', 'MEDIUM_REPAIR', 'RG'])
  serviceType?: 'MTL' | 'MTPD' | 'MEDIUM_REPAIR' | 'RG';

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
