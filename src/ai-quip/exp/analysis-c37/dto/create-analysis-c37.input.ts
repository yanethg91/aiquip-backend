import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class CreateAnalysisC37Input {
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  year: string;

  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(10)
  month: string;

  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentCode: string;

  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  brandModel: string;

  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  equipmentType: string;

  @Field(() => Float, { description: 'Rendimiento real', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  realPerformance?: number;

  @Field(() => Float, {
    description: 'Porcentaje de cumplimiento de norma',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  normCompliancePercent?: number;
}
