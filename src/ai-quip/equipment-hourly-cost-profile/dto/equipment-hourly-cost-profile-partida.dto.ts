import { PartidaOrigenEnum } from '../../calculation-service/dto/calculation.dto';
import { Field, ObjectType, ID } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  PartidaGrupo,
} from '../entities/equipment-hourly-cost-profile-partida.entity';

@ObjectType()
export class EquipmentHourlyCostProfilePartidaDto {
  @Field(() => ID, { description: 'ID único de la partida', nullable: false })
  @AutoMap()
  id: string;

  @Field(() => ID, { description: 'ID del perfil padre', nullable: false })
  @AutoMap()
  profileId: string;

  @Field(() => PartidaGrupo, {
    description: 'Grupo I-VI (1-6)',
    nullable: false,
  })
  @AutoMap()
  grupo: PartidaGrupo;

  @Field({ description: 'Número de partida 1-21', nullable: false })
  @AutoMap()
  numero: number;

  @Field({ description: 'Nombre descriptivo de la partida', nullable: false })
  @AutoMap()
  nombre: string;

  @Field({ description: 'Fórmula PRECONS II aplicada', nullable: true })
  @AutoMap()
  formula?: string;

  @Field(() => PartidaOrigenEnum, {
    description: 'Origen del valor: AUTO, MANUAL, CALC, MIX',
    nullable: false,
  })
  @AutoMap()
  origen: PartidaOrigenEnum;

  @Field({
    description: 'Primer dato de entrada (ej: consumo/h, precio, %)',
    nullable: true,
  })
  @AutoMap()
  valorDato1?: number;

  @Field({
    description:
      'Segundo dato de entrada (ej: factor carga, % sobre otra partida)',
    nullable: true,
  })
  @AutoMap()
  valorDato2?: number;

  @Field({
    description: 'Valor intermedio calculado antes de importe final',
    nullable: true,
  })
  @AutoMap()
  valorCalculado?: number;

  @Field({
    description: 'Importe final en $/h de esta partida',
    nullable: false,
  })
  @AutoMap()
  importeHora: number;

  @Field(() => ID, {
    description: 'Referencia a nomenclador de consumo (fuel, oil, grease)',
    nullable: true,
  })
  @AutoMap()
  referenciaNomencladorId?: string;

  @Field(() => ID, {
    description:
      'ID de la regla de costo aplicada (LaborCostRule, FuelCostRule, etc.)',
    nullable: true,
  })
  @AutoMap()
  reglaAplicadaId?: string;

  @Field({
    description: 'Orden de visualización dentro del grupo',
    nullable: false,
  })
  @AutoMap()
  orden: number;

  @Field({
    description: 'Indica si la partida es visible en UI',
    nullable: false,
  })
  @AutoMap()
  visible: boolean;

  @Field({
    description: 'Indica si el usuario puede editar esta partida',
    nullable: false,
  })
  @AutoMap()
  editable: boolean;
}
