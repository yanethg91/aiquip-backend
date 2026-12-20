import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateInvDecommissioningRequestInput {
  @Field() @IsString() @MaxLength(20) entityCode: string;
  @Field() @IsString() @MaxLength(50) sigla: string;
  @Field() @IsString() cause: string;
  @Field({ nullable: true }) @IsOptional() @IsString() components?: string;
  @Field({ nullable: true }) @IsOptional() @IsString() attachments?: string;
  @Field()
  @IsEnum([
    'SOLICITADA',
    'APROBADA_EMPRESA',
    'DENEGADA_EMPRESA',
    'APROBADA_GRUPO',
    'DENEGADA_GRUPO',
  ])
  status:
    | 'SOLICITADA'
    | 'APROBADA_EMPRESA'
    | 'DENEGADA_EMPRESA'
    | 'APROBADA_GRUPO'
    | 'DENEGADA_GRUPO';

  @Field() @IsDateString() requestDate: string;
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  approverName?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  approvalDate?: string;
}
