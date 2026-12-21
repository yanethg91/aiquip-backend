import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PaginationMtp42Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['TRANSPORT', 'CONSTRUCTION', 'COMPLEMENTARY'])
  category?: 'TRANSPORT' | 'CONSTRUCTION' | 'COMPLEMENTARY';

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
