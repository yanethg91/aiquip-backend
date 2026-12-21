import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp8SparePart } from '../entities/mtp8.entity';

@ObjectType()
export class Mtp8Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  partCode: string;

  @Field()
  @AutoMap()
  description: string;

  @Field({ nullable: true })
  @AutoMap()
  drawingNumber?: string;

  @Field(() => Int)
  @AutoMap()
  quantity: number;

  @Field()
  @AutoMap()
  requiredDate: Date;

  @Field()
  @AutoMap()
  supplyResponsible: string;

  @Field()
  @AutoMap()
  checkedInWarehouse: boolean;

  @Field({ nullable: true })
  @AutoMap()
  warehouseCheckDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  purchaseManagement?: string;

  @Field()
  @AutoMap()
  partsSecured: boolean;

  @Field({ nullable: true })
  @AutoMap()
  securedDate?: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp8SparePart): Mtp8Dto {
    const dto = new Mtp8Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.partCode = entity.partCode;
    dto.description = entity.description;
    dto.drawingNumber = entity.drawingNumber;
    dto.quantity = entity.quantity;
    dto.requiredDate = entity.requiredDate;
    dto.supplyResponsible = entity.supplyResponsible;
    dto.checkedInWarehouse = entity.checkedInWarehouse;
    dto.warehouseCheckDate = entity.warehouseCheckDate;
    dto.purchaseManagement = entity.purchaseManagement;
    dto.partsSecured = entity.partsSecured;
    dto.securedDate = entity.securedDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
