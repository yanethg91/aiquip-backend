import { Field, InputType } from '@nestjs/graphql';
import { PaginateInput } from '../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength, IsEnum } from 'class-validator';

@InputType()
export class PaginationInvComponentDto extends PaginateInput {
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
  @IsEnum(['MOTOR', 'AGREGADO'])
  componentType?: 'MOTOR' | 'AGREGADO';
}
