import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationInvDecommissioningDocumentDto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  entityCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  sigla?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  documentType?: string;
}
