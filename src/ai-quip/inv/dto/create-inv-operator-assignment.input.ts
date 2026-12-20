import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

@InputType()
export class CreateInvOperatorAssignmentInput {
  @Field()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field()
  @IsString()
  @MaxLength(100)
  operatorName: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  laborFile?: string;

  @Field(() => String)
  @IsDateString()
  fromDate: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsDateString()
  toDate?: string;

  @Field()
  @IsString()
  @MaxLength(20)
  entityCode: string;

  @Field({ nullable: true })
  @IsOptional()
  isActive?: boolean;
}
