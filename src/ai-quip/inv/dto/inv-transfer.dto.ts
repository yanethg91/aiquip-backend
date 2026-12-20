import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvTransfer } from '../entities/inv-transfer.entity';

@ObjectType()
export class InvTransferDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  transferType: string;

  @Field({ nullable: true })
  @AutoMap()
  fromUeb?: string;

  @Field({ nullable: true })
  @AutoMap()
  toUeb?: string;

  @Field({ nullable: true })
  @AutoMap()
  fromCompany?: string;

  @Field({ nullable: true })
  @AutoMap()
  toCompany?: string;

  @Field()
  @AutoMap()
  transferDate: Date;

  @Field({ nullable: true })
  @AutoMap()
  mtp42Reference?: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvTransfer): InvTransferDto {
    const dto = new InvTransferDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.transferType = entity.transferType;
    dto.fromUeb = entity.fromUeb;
    dto.toUeb = entity.toUeb;
    dto.fromCompany = entity.fromCompany;
    dto.toCompany = entity.toCompany;
    dto.transferDate = entity.transferDate;
    dto.mtp42Reference = entity.mtp42Reference;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
