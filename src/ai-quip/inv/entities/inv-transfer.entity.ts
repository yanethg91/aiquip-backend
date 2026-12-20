import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_transfer' })
@Index(['entityCode', 'transferDate'])
@Index(['fromUeb', 'toUeb'])
export class InvTransfer extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({
    type: 'varchar',
    length: 50,
    name: 'transfer_type',
  })
  @Field({
    description:
      'Tipo: UEB misma empresa, empresa mismo grupo, empresa externa, otro grupo, interno',
  })
  @AutoMap()
  transferType: string;

  @Column({ type: 'varchar', length: 20, name: 'from_ueb', nullable: true })
  @Field({ description: 'UEB origen', nullable: true })
  @AutoMap()
  fromUeb?: string;

  @Column({ type: 'varchar', length: 20, name: 'to_ueb', nullable: true })
  @Field({ description: 'UEB destino', nullable: true })
  @AutoMap()
  toUeb?: string;

  @Column({ type: 'varchar', length: 50, name: 'from_company', nullable: true })
  @Field({ description: 'Empresa origen', nullable: true })
  @AutoMap()
  fromCompany?: string;

  @Column({ type: 'varchar', length: 50, name: 'to_company', nullable: true })
  @Field({ description: 'Empresa destino', nullable: true })
  @AutoMap()
  toCompany?: string;

  @Column({ type: 'date', name: 'transfer_date' })
  @Field({ description: 'Fecha de traslado' })
  @AutoMap()
  transferDate: Date;

  @Column({ type: 'text', name: 'mtp42_reference', nullable: true })
  @Field({ description: 'Referencia MTP-4-2', nullable: true })
  @AutoMap()
  mtp42Reference?: string;
}
