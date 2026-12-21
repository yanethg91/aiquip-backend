import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationAuditLogDto extends PaginateInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  entityType?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  entityId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  action?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  userId?: string;
}
