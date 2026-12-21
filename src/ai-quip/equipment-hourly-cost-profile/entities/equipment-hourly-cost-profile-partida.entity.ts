import { Field, ObjectType, ID, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn, Index } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { EquipmentHourlyCostProfile } from './equipment-hourly-cost-profile.entity';
import { PartidaOrigenEnum } from '../../calculation-service/dto/calculation.dto';

export enum PartidaGrupo {
  POSESION = 1,
  OPERACION = 2,
  MANTENIMIENTO = 3,
  ESPECIAL = 4,
  MANO_DE_OBRA = 5,
  CALCULOS = 6,
}

registerEnumType(PartidaGrupo, { name: 'PartidaGrupo' });

@ObjectType()
@Entity({ name: 'equipment_hourly_cost_profile_partida' })
@Index(['profileId', 'grupo', 'numero'])
export class EquipmentHourlyCostProfilePartida extends CBaseEntity {
  @Column({ type: 'uuid', name: 'profile_id' })
  @Field(() => ID, { description: 'ID del perfil padre' })
  @AutoMap()
  profileId: string;

  @ManyToOne(() => EquipmentHourlyCostProfile, (profile) => profile.partidas, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'profile_id' })
  @Field(() => EquipmentHourlyCostProfile, {
    nullable: true,
    description: 'Perfil de tarifa horaria',
  })
  @AutoMap()
  profile?: EquipmentHourlyCostProfile;

  @Column({ type: 'int', name: 'grupo' })
  @Field({ description: 'Grupo I-VI (1-6)', nullable: false })
  @AutoMap()
  grupo: PartidaGrupo;

  @Column({ type: 'int', name: 'numero' })
  @Field({ description: 'Número de partida 1-21', nullable: false })
  @AutoMap()
  numero: number;

  @Column({ type: 'varchar', length: 150, name: 'nombre' })
  @Field({ description: 'Nombre descriptivo de la partida', nullable: false })
  @AutoMap()
  nombre: string;

  @Column({ type: 'text', name: 'formula', nullable: true })
  @Field({ description: 'Fórmula PRECONS II aplicada', nullable: true })
  @AutoMap()
  formula?: string;

  @Column({
    type: 'enum',
    enum: PartidaOrigenEnum,
    name: 'origen',
    default: PartidaOrigenEnum.MANUAL,
  })
  @Field(() => PartidaOrigenEnum, {
    description: 'Origen del valor: AUTO, MANUAL, CALC, MIX',
    nullable: false,
  })
  @AutoMap()
  origen: PartidaOrigenEnum;

  @Column({ type: 'float', name: 'valor_dato_1', nullable: true })
  @Field({
    description: 'Primer dato de entrada (ej: consumo/h, precio, %)',
    nullable: true,
  })
  @AutoMap()
  valorDato1?: number;

  @Column({ type: 'float', name: 'valor_dato_2', nullable: true })
  @Field({
    description:
      'Segundo dato de entrada (ej: factor carga, % sobre otra partida)',
    nullable: true,
  })
  @AutoMap()
  valorDato2?: number;

  @Column({ type: 'float', name: 'valor_calculado', nullable: true })
  @Field({
    description: 'Valor intermedio calculado antes de importe final',
    nullable: true,
  })
  @AutoMap()
  valorCalculado?: number;

  @Column({ type: 'float', name: 'importe_hora', default: 0 })
  @Field({
    description: 'Importe final en $/h de esta partida',
    nullable: false,
  })
  @AutoMap()
  importeHora: number;

  @Column({ type: 'uuid', name: 'referencia_nomenclador_id', nullable: true })
  @Field(() => ID, {
    description: 'Referencia a nomenclador de consumo (fuel, oil, grease)',
    nullable: true,
  })
  @AutoMap()
  referenciaNomencladorId?: string;

  @Column({ type: 'uuid', name: 'regla_aplicada_id', nullable: true })
  @Field(() => ID, {
    description:
      'ID de la regla de costo aplicada (LaborCostRule, FuelCostRule, etc.)',
    nullable: true,
  })
  @AutoMap()
  reglaAplicadaId?: string;

  @Column({ type: 'int', name: 'orden', default: 0 })
  @Field({
    description: 'Orden de visualización dentro del grupo',
    nullable: false,
  })
  @AutoMap()
  orden: number;

  @Column({ type: 'boolean', name: 'visible', default: true })
  @Field({
    description: 'Indica si la partida es visible en UI',
    nullable: false,
  })
  @AutoMap()
  visible: boolean;

  @Column({ type: 'boolean', name: 'editable', default: false })
  @Field({
    description: 'Indica si el usuario puede editar esta partida',
    nullable: false,
  })
  @AutoMap()
  editable: boolean;
}
