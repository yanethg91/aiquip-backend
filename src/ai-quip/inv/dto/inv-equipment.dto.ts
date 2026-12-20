import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvEquipment } from '../entities/inv-equipment.entity';

@ObjectType()
export class InvEquipmentDto {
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
  inventoryNumber: string;

  @Field({ nullable: true })
  @AutoMap()
  uaNumber?: string;

  @Field({ nullable: true })
  @AutoMap()
  serialNumber?: string;

  @Field({ nullable: true })
  @AutoMap()
  motorSerial?: string;

  @Field({ nullable: true })
  @AutoMap()
  chassisNumber?: string;

  @Field({ nullable: true })
  @AutoMap()
  manufactureYear?: number;

  @Field({ nullable: true })
  @AutoMap()
  exploitationDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  uebCode?: string;

  @Field({ nullable: true })
  @AutoMap()
  collectiveCode?: string;

  @Field({ nullable: true })
  @AutoMap()
  costCenterCode?: string;

  @Field({ nullable: true })
  @AutoMap()
  gpsNumber?: string;

  @Field()
  @AutoMap()
  status: 'MB' | 'ALQ' | 'BAJ';

  @Field()
  @AutoMap()
  isActive: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvEquipment): InvEquipmentDto {
    const dto = new InvEquipmentDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.inventoryNumber = entity.inventoryNumber;
    dto.uaNumber = entity.uaNumber;
    dto.serialNumber = entity.serialNumber;
    dto.motorSerial = entity.motorSerial;
    dto.chassisNumber = entity.chassisNumber;
    dto.manufactureYear = entity.manufactureYear;
    dto.exploitationDate = entity.exploitationDate;
    dto.uebCode = entity.uebCode;
    dto.collectiveCode = entity.collectiveCode;
    dto.costCenterCode = entity.costCenterCode;
    dto.gpsNumber = entity.gpsNumber;
    dto.status = entity.status;
    dto.isActive = entity.isActive;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
