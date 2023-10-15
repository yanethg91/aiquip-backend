import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, ValidateIf } from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { MachineryType } from 'src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEquipmentClassifierInput } from './create-equipment-classifier.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateEquipmentClassifierInput extends PartialType(
  CreateEquipmentClassifierInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Documento del mincon id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => Int, {
    description: 'Codigo del Clasificador',
  })
  @AutoMap()
  @IsNotEmpty()
  @ValidateIf((object, value) => value !== undefined || null)
  code?: number;

  @Field(() => String, { description: 'País', nullable: false })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  country?: Country;

  @Field(() => EquipmentType, {
    description: 'Tipo de Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  equipmentType: EquipmentType;

  @Field(() => MachineryType, {
    description: 'Tipo de Maquinaria',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  machinaryType: MachineryType;

  @Field(() => Brand, {
    description: 'Marca',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  brand: Brand;

  @Field(() => Model, {
    description: 'Modelo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  model: Model;
}
