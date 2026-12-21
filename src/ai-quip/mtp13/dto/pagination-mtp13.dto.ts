import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PaginationMtp13Dto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['N', 'R', 'U'])
  type?: 'N' | 'R' | 'U';

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['INSTALLED', 'REMOVED'])
  status?: 'INSTALLED' | 'REMOVED';

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  installationDateFrom?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  installationDateTo?: string;
}
