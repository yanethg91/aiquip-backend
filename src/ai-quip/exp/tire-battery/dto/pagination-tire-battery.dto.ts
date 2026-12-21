import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginateInput } from '../../../config/pagination/dto/paginate.args';

@InputType()
export class PaginationTireBatteryDto extends PaginateInput {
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
  @MaxLength(50)
  equipmentType?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(1)
  itemType?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  source?: string;
}
