import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, MaxLength, IsInt } from 'class-validator';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';

@InputType()
export class PaginationForm126_241Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsInt()
  year?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsInt()
  quarter?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;
}
