import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Uom } from '../../uom/entities/uom.entity';
import { EquipmentStandardSelectedEquipments } from '../entities/equipment-standard-selected-equipments.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';

@ObjectType()
export class EquipmentStandardDto {
  @Field(() => String, {
    description: 'Id de la Norma de equipo',
  })
  @AutoMap()
  id: string;

  @Field(() => String, {
    description: 'Código',
    nullable: false,
  })
  @AutoMap()
  code: string;

  @Field(() => Number, {
    description: 'Capacidad',
    nullable: false,
  })
  @AutoMap()
  capacity: number;

  @Field(() => String, {
    description: 'Descripción del equipo',
    nullable: false,
  })
  @AutoMap()
  operationDescription: string;

  @Field(() => String, {
    description: 'Tipo de equipos',
    nullable: false,
  })
  @AutoMap()
  type: string;

  @Field(() => Uom, {
    description: 'UM',
    nullable: false,
  })
  @AutoMap()
  uom: Uom;

  @Field(() => [EquipmentStandardSelectedEquipments], { 
    nullable: true,
    description: 'Equipos'
  })
  selectedEquipments: EquipmentStandardSelectedEquipments[];
}
