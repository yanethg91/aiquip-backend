import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export type InvDecommissioningDocumentType =
  | 'CG-20'
  | 'TRANSFER_ANNEX'
  | 'APPROVED_REQUESTS_LIST';

@ObjectType()
@Entity({ name: 'inv_decommissioning_document' })
@Index(['entityCode'])
@Index(['sigla'])
@Index(['documentType'])
export class InvDecommissioningDocument extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Codigo de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del documento' })
  @AutoMap()
  sigla: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'document_type',
  })
  @Field({
    description:
      'Tipo: CG-20, Anexo de transferencia, Lista de solicitudes aprobadas',
  })
  @AutoMap()
  documentType: InvDecommissioningDocumentType;

  @Column({ type: 'text', name: 'content', nullable: true })
  @Field({ description: 'Contenido del documento', nullable: true })
  @AutoMap()
  content?: string;

  @Column({ type: 'date', name: 'document_date' })
  @Field({ description: 'Fecha del documento' })
  @AutoMap()
  documentDate: Date;

  @Column({ type: 'varchar', length: 255, name: 'file_path', nullable: true })
  @Field({ description: 'Ruta del archivo', nullable: true })
  @AutoMap()
  filePath?: string;
}
