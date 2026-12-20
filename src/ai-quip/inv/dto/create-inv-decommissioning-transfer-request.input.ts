import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateInvDecommissioningTransferRequestInput {
  @Field() @IsString() @MaxLength(20) entityCode: string;
  @Field() @IsString() @MaxLength(50) sigla: string;
  @Field() @IsString() @MaxLength(50) transferVariant: string;
  @Field({ nullable: true }) @IsOptional() @IsString() reason?: string;
  @Field()
  @IsEnum([
    'SOLICITADA',
    'APROBADA_EMPRESA',
    'DENEGADA_EMPRESA',
    'APROBADA_GRUPO',
    'DENEGADA_GRUPO',
    'APROBADA_MICONS',
    'DENEGADA_MICONS',
  ])
  status:
    | 'SOLICITADA'
    | 'APROBADA_EMPRESA'
    | 'DENEGADA_EMPRESA'
    | 'APROBADA_GRUPO'
    | 'DENEGADA_GRUPO'
    | 'APROBADA_MICONS'
    | 'DENEGADA_MICONS';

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
