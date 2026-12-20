import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_audit_log' })
export class AuditLog extends CBaseEntity {
  @Column({ type: 'varchar', length: 100, name: 'entity_type' })
  @Field({ description: 'Tipo de entidad auditada' })
  @AutoMap()
  entityType: string;

  @Column({ type: 'varchar', length: 100, name: 'entity_id' })
  @Field({ description: 'ID de la entidad auditada' })
  @AutoMap()
  entityId: string;

  @Column({ type: 'varchar', length: 20, name: 'action' })
  @Field({ description: 'Acción realizada: create, update, delete' })
  @AutoMap()
  action: string;

  @Column({ type: 'jsonb', name: 'old_values', nullable: true })
  @Field({ description: 'Valores previos', nullable: true })
  @AutoMap()
  oldValues?: any;

  @Column({ type: 'jsonb', name: 'new_values', nullable: true })
  @Field({ description: 'Valores nuevos', nullable: true })
  @AutoMap()
  newValues?: any;

  @Column({ type: 'varchar', length: 100, name: 'user_id' })
  @Field({ description: 'ID del usuario que realizó el cambio' })
  @AutoMap()
  userId: string;

  @Column({ type: 'timestamp', name: 'timestamp' })
  @Field({ description: 'Fecha y hora del cambio' })
  @AutoMap()
  timestamp: Date;
}
