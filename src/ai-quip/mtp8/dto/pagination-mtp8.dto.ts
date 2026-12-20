import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationMtp8Dto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  partCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  supplyResponsible?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['true', 'false'])
  checkedInWarehouse?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['true', 'false'])
  partsSecured?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  requiredDateFrom?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  requiredDateTo?: string;
}
