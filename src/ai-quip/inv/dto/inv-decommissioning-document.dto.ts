import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvDecommissioningDocument } from '../entities/inv-decommissioning-document.entity';

@ObjectType()
export class InvDecommissioningDocumentDto {
  @Field() @AutoMap() id: string;
  @Field() @AutoMap() entityCode: string;
  @Field() @AutoMap() sigla: string;
  @Field() @AutoMap() documentType: string;
  @Field({ nullable: true }) @AutoMap() content?: string;
  @Field() @AutoMap() documentDate: Date;
  @Field({ nullable: true }) @AutoMap() filePath?: string;
  @Field() @AutoMap() createdAt: Date;
  @Field() @AutoMap() updatedAt: Date;

  static fromEntity(
    entity: InvDecommissioningDocument,
  ): InvDecommissioningDocumentDto {
    const dto = new InvDecommissioningDocumentDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.documentType = entity.documentType;
    dto.content = entity.content;
    dto.documentDate = entity.documentDate;
    dto.filePath = entity.filePath;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
