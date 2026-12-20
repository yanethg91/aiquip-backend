import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateInvDecommissioningDocumentInput {
  @Field() @IsString() @MaxLength(20) entityCode: string;
  @Field() @IsString() @MaxLength(50) sigla: string;
  @Field() @IsString() @MaxLength(50) documentType: string;
  @Field({ nullable: true }) @IsOptional() @IsString() content?: string;
  @Field() @IsDateString() documentDate: string;
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  filePath?: string;
}
