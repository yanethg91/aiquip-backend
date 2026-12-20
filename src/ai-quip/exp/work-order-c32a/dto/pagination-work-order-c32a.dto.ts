import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginateArgs } from '../../../config/pagination/dto/paginate.args';

@InputType()
export class PaginationWorkOrderC32ADto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  date?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  company?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  brigade?: string;
}
