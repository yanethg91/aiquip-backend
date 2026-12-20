import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { TireBattery } from '../entities/tire-battery.entity';

@ObjectType()
export class TireBatteryDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  equipmentType: string;

  @Field()
  @AutoMap()
  itemType: string;

  @Field()
  @AutoMap()
  durationKm: number;

  @Field({ nullable: true })
  @AutoMap()
  durationLiters?: number;

  @Field()
  @AutoMap()
  reason: string;

  @Field()
  @AutoMap()
  source: string;

  @Field()
  @AutoMap()
  installationDate: Date;

  @Field({ nullable: true })
  @AutoMap()
  removalDate?: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: TireBattery): TireBatteryDto {
    const dto = new TireBatteryDto();
    dto.id = entity.id;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.itemType = entity.itemType;
    dto.durationKm = entity.durationKm;
    dto.durationLiters = entity.durationLiters;
    dto.reason = entity.reason;
    dto.source = entity.source;
    dto.installationDate = entity.installationDate;
    dto.removalDate = entity.removalDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
