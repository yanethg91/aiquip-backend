import { Field, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { OilApplicationType } from '../entities/oil.entity';

@InputType()
export class CreateOilInput {
  @Field({ description: 'Nombre del aceite', nullable: false })
  @AutoMap()
  @MaxLength(150)
  @IsNotEmpty()
  @IsString()
  name: string;

  @Field(() => OilApplicationType, {
    description: 'Tipo de aplicación del aceite',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsEnum(OilApplicationType)
  applicationType: OilApplicationType;

  @Field(() => String, {
    description: 'ID del tipo de aceite',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  oilTypeId: string;

  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;

  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  manufacturer?: string;

  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  partNumber?: string;

  @Field({
    description: 'Grado de viscosidad (ej: SAE 15W-40)',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  viscosityGrade?: string;
}
