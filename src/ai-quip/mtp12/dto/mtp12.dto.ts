import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp12Norm } from '../entities/mtp12.entity';

@ObjectType()
export class Mtp12Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  serviceCode: string;

  @Field()
  @AutoMap()
  serviceName: string;

  @Field(() => Int)
  @AutoMap()
  intervalValue: number;

  @Field()
  @AutoMap()
  intervalUnit: 'HOURS' | 'KM' | 'LITERS';

  @Field()
  @AutoMap()
  validFrom: Date;

  @Field({ nullable: true })
  @AutoMap()
  validTo?: Date;

  @Field()
  @AutoMap()
  equipmentType: string;

  @Field()
  @AutoMap()
  isActive: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp12Norm): Mtp12Dto {
    const dto = new Mtp12Dto();
    dto.id = entity.id;
    dto.brandModel = entity.brandModel;
    dto.serviceCode = entity.serviceCode;
    dto.serviceName = entity.serviceName;
    dto.intervalValue = entity.intervalValue;
    dto.intervalUnit = entity.intervalUnit;
    dto.validFrom = entity.validFrom;
    dto.validTo = entity.validTo;
    dto.equipmentType = entity.equipmentType;
    dto.isActive = entity.isActive;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
