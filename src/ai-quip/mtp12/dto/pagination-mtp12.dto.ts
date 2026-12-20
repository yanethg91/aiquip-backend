import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationMtp12Dto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  brandModel?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  serviceCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentType?: string;

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
