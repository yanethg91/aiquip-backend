import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_notification' })
export class Notification extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'type' })
  @Field({
    description:
      'Tipo de notificación (mantenimiento, expiración, aprobación, discrepancia)',
  })
  @AutoMap()
  type: string;

  @Column({ type: 'varchar', length: 200, name: 'title' })
  @Field({ description: 'Título de la notificación' })
  @AutoMap()
  title: string;

  @Column({ type: 'text', name: 'message' })
  @Field({ description: 'Mensaje de la notificación' })
  @AutoMap()
  message: string;

  @Column({ type: 'varchar', length: 20, name: 'entity_code', nullable: true })
  @Field({ description: 'Código de entidad relacionada', nullable: true })
  @AutoMap()
  entityCode?: string;

  @Column({ type: 'varchar', length: 10, name: 'year', nullable: true })
  @Field({ description: 'Año relacionado', nullable: true })
  @AutoMap()
  year?: string;

  @Column({ type: 'boolean', default: false, name: 'read_status' })
  @Field({ description: 'Estado de lectura', defaultValue: false })
  @AutoMap()
  readStatus: boolean;

  @Column({ type: 'varchar', length: 100, name: 'target_user' })
  @Field({ description: 'Usuario destino' })
  @AutoMap()
  targetUser: string;
}
