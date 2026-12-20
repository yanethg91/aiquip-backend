import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Min,
  IsDate,
} from 'class-validator';
import { CreateTireBatteryInput } from './create-tire-battery.input';
import { GeneralMessages } from '../../../../config/util/messages/general.messages';

@InputType()
export class UpdateTireBatteryInput extends PartialType(
  CreateTireBatteryInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TireBattery id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;

  @Field({ description: 'Código de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentCode?: string;

  @Field({ description: 'Marca-Modelo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  brandModel?: string;

  @Field({ description: 'Tipo de equipo', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  equipmentType?: string;

  @Field({
    description: 'Tipo: N (Nuevo), R (Recapado), U (Usado)',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(1)
  itemType?: string;

  @Field(() => Float, { description: 'Duración en km', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsInt()
  @Min(0)
  durationKm?: number;

  @Field(() => Float, { description: 'Duración en litros', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsInt()
  @Min(0)
  durationLiters?: number;

  @Field({ description: 'Razón de instalación/remoción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  reason?: string;

  @Field({ description: 'Origen: MTP-6 o C-38', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  source?: string;

  @Field({ description: 'Fecha de instalación', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsDate()
  installationDate?: Date;

  @Field({ description: 'Fecha de remoción', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsDate()
  removalDate?: Date;
}
