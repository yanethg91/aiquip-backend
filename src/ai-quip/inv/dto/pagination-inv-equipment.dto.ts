import { Field, InputType } from '@nestjs/graphql';
import { PaginateArgs } from '../../config/pagination/dto/paginate.args';
import { IsOptional, IsString, MaxLength, IsEnum } from 'class-validator';

@InputType()
export class PaginationInvEquipmentDto extends PaginateArgs {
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
  @IsEnum(['MB', 'ALQ', 'BAJ'])
  status?: 'MB' | 'ALQ' | 'BAJ';

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
