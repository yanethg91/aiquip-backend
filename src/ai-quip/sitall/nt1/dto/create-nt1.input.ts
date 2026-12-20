import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class ComponentConditionInput {
  @Field()
  @IsEnum(['ENGINE', 'AGGREGATE', 'ACCESSORY', 'TIRE', 'BATTERY', 'OTHER'])
  componentType:
    | 'ENGINE'
    | 'AGGREGATE'
    | 'ACCESSORY'
    | 'TIRE'
    | 'BATTERY'
    | 'OTHER';

  @Field()
  @IsString()
  @MaxLength(100)
  identifier: string;

  @Field()
  @IsString()
  @MaxLength(500)
  condition: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  observations?: string;
}

@InputType()
export class CreateNt1Input {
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
  receptionDate: string;

  @Field()
  @IsString()
  receptionTime: string;

  @Field()
  @IsString()
  @MaxLength(1000)
  equipmentCondition: string;

  @Field(() => [ComponentConditionInput], { nullable: true })
  @IsOptional()
  componentsCondition?: ComponentConditionInput[];

  @Field({ nullable: true })
  @IsOptional()
  @IsEnum(['RECEIVED', 'IN_PROCESS', 'DELIVERED'])
  status?: 'RECEIVED' | 'IN_PROCESS' | 'DELIVERED';
}
