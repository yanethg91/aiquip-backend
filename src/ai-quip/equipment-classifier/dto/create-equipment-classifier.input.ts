import { AutoMap } from '@automapper/classes';
import { Field, InputType } from '@nestjs/graphql';
import {
  IsBoolean,
  IsNotEmpty,
  IsString,
  IsUUID,
  ValidateIf,
} from 'class-validator';
import { Brand } from '../../../ai-quip/brand/entities/brand.entity';
import { Country } from '../../../ai-quip/country/entities/country.entity';
import { EquipmentType } from '../../../ai-quip/equipment-type/entities/equipment-type.entity';
import { MachineryType } from '../../../ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from '../../../ai-quip/model/entities/model.entity';

@InputType()
export class CreateEquipmentClassifierInput {
  @Field(() => String, {
    description: 'Codigo del Clasificador',
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  code: string;

  @Field({
    description: 'Tiene Numero de Serie',
  })
  @AutoMap()
  @IsBoolean()
  @ValidateIf((object, value) => value !== undefined || null)
  serial: boolean;

  @Field({
    description: 'Tiene Matricula',
  })
  @AutoMap()
  @IsBoolean()
  @ValidateIf((object, value) => value !== undefined || null)
  tuition: boolean;

  @Field({
    description: ' Tiene C-32',
  })
  @AutoMap()
  @IsBoolean()
  @ValidateIf((object, value) => value !== undefined || null)
  c32: boolean;

  @Field({
    description: 'Tiene hoja de ruta',
  })
  @AutoMap()
  @IsBoolean()
  @ValidateIf((object, value) => value !== undefined || null)
  rutePaper: boolean;

  @Field({
    description: 'Hoja de Ruta Simmple',
  })
  @AutoMap()
  @IsBoolean()
  @ValidateIf((object, value) => value !== undefined || null)
  simpleRutePaper: boolean;

  @Field(() => String, { description: 'País', nullable: false })
  @AutoMap()
  @IsUUID()
  country: Country;

  @Field(() => String, {
    description: 'Tipo de Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  equipmentType: EquipmentType;

  @Field(() => String, {
    description: 'Tipo de Maquinaria',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  machineryType: MachineryType;

  @Field(() => String, {
    description: 'Marca',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  brand: Brand;

  @Field(() => String, {
    description: 'Modelo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  model: Model;
}
