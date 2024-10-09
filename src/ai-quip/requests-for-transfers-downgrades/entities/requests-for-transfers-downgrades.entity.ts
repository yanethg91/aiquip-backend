import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';
import { RequestsForTransfersDowngradeRule } from '../../../config/rules/requests-for-transfers-downgrades.rule';

@ObjectType()
@Entity({ name: 'requests_for_transfers_downgrades' })
export class RequestsForTransfersDowngrades extends CBaseEntity {
  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.noSolicitudDescription,
  })
  @AutoMap()
  noSolicitud: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.noInventarioDescription,
  })
  @AutoMap()
  noInventario: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.entidadEmisoraDescription,
  })
  @AutoMap()
  entidadEmisora: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.entidadReceptoraDescription,
  })
  @AutoMap()
  entidadReceptora: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.fechaDeSolicitudDescription,
  })
  @AutoMap()
  fechaDeSolicitud: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.estadoDesciption,
  })
  @AutoMap()
  estado: string;

  @Column({
    type: 'varchar',
  })
  @Field({
    description: RequestsForTransfersDowngradeRule.tipoDeTrasladoDescription,
  })
  @AutoMap()
  tipoDeTraslado: string;
}
