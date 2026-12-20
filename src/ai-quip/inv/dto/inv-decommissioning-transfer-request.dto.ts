import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvDecommissioningTransferRequest } from '../entities/inv-decommissioning-transfer-request.entity';

@ObjectType()
export class InvDecommissioningTransferRequestDto {
  @Field() @AutoMap() id: string;
  @Field() @AutoMap() entityCode: string;
  @Field() @AutoMap() sigla: string;
  @Field() @AutoMap() transferVariant: string;
  @Field({ nullable: true }) @AutoMap() reason?: string;
  @Field() @AutoMap() status:
    | 'SOLICITADA'
    | 'APROBADA_EMPRESA'
    | 'DENEGADA_EMPRESA'
    | 'APROBADA_GRUPO'
    | 'DENEGADA_GRUPO'
    | 'APROBADA_MICONS'
    | 'DENEGADA_MICONS';

  @Field() @AutoMap() requestDate: Date;
  @Field({ nullable: true }) @AutoMap() approverName?: string;
  @Field({ nullable: true }) @AutoMap() approvalDate?: Date;
  @Field() @AutoMap() createdAt: Date;
  @Field() @AutoMap() updatedAt: Date;

  static fromEntity(
    entity: InvDecommissioningTransferRequest,
  ): InvDecommissioningTransferRequestDto {
    const dto = new InvDecommissioningTransferRequestDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.transferVariant = entity.transferVariant;
    dto.reason = entity.reason;
    dto.status = entity.status;
    dto.requestDate = entity.requestDate;
    dto.approverName = entity.approverName;
    dto.approvalDate = entity.approvalDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
