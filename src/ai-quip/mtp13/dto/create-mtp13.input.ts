import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

@InputType()
export class CreateMtp13Input {
  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(100)
  serialNumber: string;

  @Field()
  @IsEnum(['N', 'R', 'U'])
  type: 'N' | 'R' | 'U';

  @Field()
  @IsDateString()
  installationDate: string;

  @Field()
  @IsString()
  @MaxLength(200)
  installationReason: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  removalDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  removalReason?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  durationKm?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0)
  durationLiters?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['INSTALLED', 'REMOVED'])
  status?: 'INSTALLED' | 'REMOVED';
}
