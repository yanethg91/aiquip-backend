import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../config/pagination/dto/paginate.args';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class PaginationInvOperatorAssignmentDto extends PaginateArgs {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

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
  @IsBoolean()
  isActive?: boolean;
}
