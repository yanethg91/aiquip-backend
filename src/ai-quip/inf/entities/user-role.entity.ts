import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_user_role' })
export class UserRole extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'role_name' })
  @Field({ description: 'Nombre del rol' })
  @AutoMap()
  roleName: string;

  @Column({ type: 'varchar', length: 20, name: 'level' })
  @Field({ description: 'Nivel de visibilidad: UEB, empresa, OSDE, organismo' })
  @AutoMap()
  level: string;

  @Column({ type: 'jsonb', name: 'permissions' })
  @Field({ description: 'Lista de permisos del rol' })
  @AutoMap()
  permissions: string[];
}
