import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_digital_expediente' })
export class DigitalExpediente extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'equipment_sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  equipmentSigla: string;

  @Column({ type: 'varchar', length: 50, name: 'category' })
  @Field({ description: 'Categoría del expediente' })
  @AutoMap()
  category: string;

  @Column({ type: 'varchar', length: 50, name: 'document_type' })
  @Field({
    description:
      'Tipo de documento (MTP-4-2, MTP-5, MTP-6, MTP-12, MTP-13, historial, servicios, reparaciones)',
  })
  @AutoMap()
  documentType: string;

  @Column({ type: 'jsonb', name: 'document_data' })
  @Field({ description: 'Datos del documento' })
  @AutoMap()
  documentData: any;

  @Column({ type: 'varchar', length: 20, name: 'document_version' })
  @Field({ description: 'Versión del documento' })
  @AutoMap()
  documentVersion: string;
}
