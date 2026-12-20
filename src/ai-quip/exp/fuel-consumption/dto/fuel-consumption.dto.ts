import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { FuelConsumption } from '../entities/fuel-consumption.entity';

@ObjectType()
export class FuelConsumptionDto {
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

  @Field(() => Float)
  @AutoMap()
  litersConsumed: number;

  @Field(() => Float)
  @AutoMap()
  normComparison: number;

  @Field(() => Float)
  @AutoMap()
  physicalPerformancePerLiter: number;

  @Field()
  @AutoMap()
  excessConsumptionAlert: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: FuelConsumption): FuelConsumptionDto {
    const dto = new FuelConsumptionDto();
    dto.id = entity.id;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.litersConsumed = entity.litersConsumed;
    dto.normComparison = entity.normComparison;
    dto.physicalPerformancePerLiter = entity.physicalPerformancePerLiter;
    dto.excessConsumptionAlert = entity.excessConsumptionAlert;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
