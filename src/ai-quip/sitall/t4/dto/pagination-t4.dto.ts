import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationT4Dto extends PaginateArgs {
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
  componentNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['IN_REPAIR', 'REPAIRED', 'SCRAPPED'])
  status?: 'IN_REPAIR' | 'REPAIRED' | 'SCRAPPED';
}
