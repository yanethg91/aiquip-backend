import { AutoMap } from '@automapper/classes';
import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { EquipmentType } from 'src/ai-quip/equipment-type/entities/equipment-type.entity';
import { MachineryType } from 'src/ai-quip/machinery-type/entities/machinery-type.entity';
import { Model } from 'src/ai-quip/model/entities/model.entity';

@InputType()
export class CreateEquipmentClassifierInput {
  @Field(() => Int, {
    description: 'Codigo del Clasificador',
  })
  @AutoMap()
  @IsNotEmpty()
  code: number;

  @Field(() => String, { description: 'País', nullable: false })
  @AutoMap()
  @IsUUID()
  country: Country;

  @Field(() => EquipmentType, {
    description: 'Tipo de Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  equipmentType: EquipmentType;

  @Field(() => MachineryType, {
    description: 'Tipo de Maquinaria',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  machinaryType: MachineryType;

  @Field(() => Brand, {
    description: 'Marca',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  brand: Brand;

  @Field(() => Model, {
    description: 'Modelo',
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  model: Model;
}
