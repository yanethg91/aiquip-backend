import { Field, InputType } from '@nestjs/graphql';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateInvEquipmentInput {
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
  inventoryNumber: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  uaNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  serialNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  motorSerial?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  chassisNumber?: string;

  @Field({ nullable: true })
  @IsOptional()
  manufactureYear?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  exploitationDate?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  uebCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  collectiveCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  costCenterCode?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  gpsNumber?: string;

  @Field()
  @IsEnum(['MB', 'ALQ', 'BAJ'])
  status: 'MB' | 'ALQ' | 'BAJ';

  @Field({ defaultValue: true })
  @IsOptional()
  isActive: boolean;
}
