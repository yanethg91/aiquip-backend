import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { MachineryType } from 'src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { ManyToOne, JoinColumn } from 'typeorm';

@ObjectType()
export class EquipmentClassifierDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Tipo de documento: id'),
  })
  @AutoMap()
  id: string;

  @Field(() => Int, {
    description: 'Codigo del clasificador',
  })
  @AutoMap()
  code: number;

  @Field({
    description: 'Tiene Numero de Serie',
  })
  @AutoMap()
  serial: boolean;

  @Field({
    description: 'Tiene Matricula',
  })
  @AutoMap()
  tuition: boolean;

  @Field({
    description: ' Tiene C-32',
  })
  @AutoMap()
  c32: boolean;

  @Field({
    description: 'Tiene hoja de ruta',
  })
  @AutoMap()
  rutePaper: boolean;

  @Field({
    description: 'Hoja de Ruta Simmple',
  })
  @AutoMap()
  simpleRutePaper: boolean;

  @Field(() => Country, { description: 'País', nullable: false })
  @AutoMap()
  country: Country;

  @Field(() => EquipmentType, {
    description: 'Tipo de Equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentType: EquipmentType;

  // @Field(() => MachineryType, {
  //   description: 'Tipo de Maquinaria',
  //   nullable: false,
  // })
  // @AutoMap()
  // machinaryType: MachineryType;

  // @Field(() => Brand, {
  //   description: 'Marca',
  //   nullable: false,
  // })
  // @AutoMap()
  // brand: Brand;
  //
  // @Field(() => Model, {
  //   description: 'Modelo',
  //   nullable: false,
  // })
  // @AutoMap()
  // model: Model;
}
