import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateInvTransferInput {
  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field()
  @IsString()
  @MaxLength(50)
  sigla: string;

  @Field()
  @IsString()
  @MaxLength(50)
  transferType: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  fromUeb?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  toUeb?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  fromCompany?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  toCompany?: string;

  @Field()
  @IsDateString()
  transferDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  mtp42Reference?: string;
}
