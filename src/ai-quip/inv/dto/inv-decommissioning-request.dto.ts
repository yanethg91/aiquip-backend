import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvDecommissioningRequest } from '../entities/inv-decommissioning-request.entity';

@ObjectType()
export class InvDecommissioningRequestDto {
  @Field() @AutoMap() id: string;
  @Field() @AutoMap() entityCode: string;
  @Field() @AutoMap() sigla: string;
  @Field() @AutoMap() cause: string;
  @Field({ nullable: true }) @AutoMap() components?: string;
  @Field({ nullable: true }) @AutoMap() attachments?: string;
  @Field() @AutoMap() status:
    | 'SOLICITADA'
    | 'APROBADA_EMPRESA'
    | 'DENEGADA_EMPRESA'
    | 'APROBADA_GRUPO'
    | 'DENEGADA_GRUPO';

  @Field() @AutoMap() requestDate: Date;
  @Field({ nullable: true }) @AutoMap() approverName?: string;
  @Field({ nullable: true }) @AutoMap() approvalDate?: Date;
  @Field() @AutoMap() createdAt: Date;
  @Field() @AutoMap() updatedAt: Date;

  static fromEntity(
    entity: InvDecommissioningRequest,
  ): InvDecommissioningRequestDto {
    const dto = new InvDecommissioningRequestDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.cause = entity.cause;
    dto.components = entity.components;
    dto.attachments = entity.attachments;
    dto.status = entity.status;
    dto.requestDate = entity.requestDate;
    dto.approverName = entity.approverName;
    dto.approvalDate = entity.approvalDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
