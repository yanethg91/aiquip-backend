import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateNt3Input {
  @Field()
  @IsString()
  @MaxLength(100)
  workshop: string;

  @Field()
  @IsString()
  @MaxLength(50)
  workOrderNumber: string;

  @Field()
  @IsString()
  @MaxLength(20)
  sigla: string;

  @Field()
  @IsDateString()
  registrationDate: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['OPEN', 'IN_PROCESS', 'FINISHED', 'INVOICED'])
  status?: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsOptional()
  relatedNt2Id?: number;
}
