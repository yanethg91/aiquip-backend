import { Field, InputType } from '@nestjs/graphql';
import { JsonScalar } from '../../../config/graphql/json.scalars';
import { IsOptional, IsString, MaxLength, IsInt, Min } from 'class-validator';

@InputType()
export class CreateInvTechnicalSheetInput {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(50)
  sigla: string;

  @Field(() => JsonScalar, { nullable: true })
  @IsOptional()
  baseParameters?: any;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  motorBrand?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  motorModel?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsInt()
  motorPower?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  motorSerial?: string;

  @Field()
  @IsOptional()
  @IsInt()
  @Min(0)
  consumptionIndex: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  complexity?: string;
}
