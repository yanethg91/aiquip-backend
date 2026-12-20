import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_operator_assignment' })
@Index(['equipmentCode'])
@Index(['entityCode'])
@Index(['fromDate', 'toDate'])
export class InvOperatorAssignment extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Codigo del equipo' })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 100, name: 'operator_name' })
  @Field({ description: 'Nombre del operador / conductor' })
  @AutoMap()
  operatorName: string;

  @Column({ type: 'varchar', length: 50, name: 'labor_file', nullable: true })
  @Field({ description: 'Hoja de vida / expediente laboral', nullable: true })
  @AutoMap()
  laborFile?: string;

  @Column({ type: 'date', name: 'from_date' })
  @Field({ description: 'Fecha desde' })
  @AutoMap()
  fromDate: Date;

  @Column({ type: 'date', name: 'to_date', nullable: true })
  @Field({ description: 'Fecha hasta', nullable: true })
  @AutoMap()
  toDate?: Date;

  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Codigo de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  @Field({ description: 'Asignacion activa', defaultValue: true })
  @AutoMap()
  isActive: boolean;
}
