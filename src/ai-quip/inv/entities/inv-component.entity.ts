import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export type InvComponentType = 'MOTOR' | 'AGREGADO' | 'OTRO';

@ObjectType()
@Entity({ name: 'inv_component' })
@Index(['entityCode'])
@Index(['sigla'])
@Index(['componentType'])
export class InvComponent extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Codigo de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del componente' })
  @AutoMap()
  sigla: string;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'component_type',
  })
  @Field({ description: 'Tipo: MOTOR, AGREGADO, OTRO' })
  @AutoMap()
  componentType: InvComponentType;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'component_serial',
    nullable: true,
  })
  @Field({ description: 'Numero de serie del componente', nullable: true })
  @AutoMap()
  componentSerial?: string;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'component_state',
    nullable: true,
  })
  @Field({ description: 'Estado del componente', nullable: true })
  @AutoMap()
  componentState?: string;

  @Column({ type: 'date', name: 'delivery_date', nullable: true })
  @Field({ description: 'Fecha de entrega', nullable: true })
  @AutoMap()
  deliveryDate?: Date;
}
