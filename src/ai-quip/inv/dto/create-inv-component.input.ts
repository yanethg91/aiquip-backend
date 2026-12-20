import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateInvComponentInput {
  @Field() @IsString() @MaxLength(20) entityCode: string;
  @Field() @IsString() @MaxLength(50) sigla: string;
  @Field() @IsEnum(['MOTOR', 'AGREGADO']) componentType: 'MOTOR' | 'AGREGADO';
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  componentSerial?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  componentState?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  deliveryDate?: string;
}
