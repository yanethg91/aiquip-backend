import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { DigitalExpediente } from '../entities/digital-expediente.entity';

@ObjectType()
export class DigitalExpedienteDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  equipmentSigla: string;

  @Field()
  @AutoMap()
  category: string;

  @Field()
  @AutoMap()
  documentType: string;

  @Field()
  @AutoMap()
  documentData: any;

  @Field()
  @AutoMap()
  documentVersion: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: DigitalExpediente): DigitalExpedienteDto {
    const dto = new DigitalExpedienteDto();
    dto.id = entity.id;
    dto.equipmentSigla = entity.equipmentSigla;
    dto.category = entity.category;
    dto.documentType = entity.documentType;
    dto.documentData = entity.documentData;
    dto.documentVersion = entity.documentVersion;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
