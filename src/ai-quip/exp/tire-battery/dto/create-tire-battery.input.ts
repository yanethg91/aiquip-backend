import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsDate,
  IsInt,
  Min,
} from 'class-validator';

@InputType()
export class CreateTireBatteryInput {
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

  @Field({
    description: 'Tipo: N (Nuevo), R (Recapado), U (Usado)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(1)
  itemType: string;

  @Field(() => Float, { description: 'Duración en km' })
  @AutoMap()
  @IsInt()
  @Min(0)
  durationKm: number;

  @Field(() => Float, { description: 'Duración en litros', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsInt()
  @Min(0)
  durationLiters?: number;

  @Field({ description: 'Razón de instalación/remoción', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  reason: string;

  @Field({ description: 'Origen: MTP-6 o C-38', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  source: string;

  @Field({ description: 'Fecha de instalación', nullable: false })
  @AutoMap()
  @IsDate()
  installationDate: Date;

  @Field({ description: 'Fecha de remoción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsDate()
  removalDate?: Date;
}
