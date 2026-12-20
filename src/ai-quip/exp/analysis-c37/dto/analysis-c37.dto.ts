import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AnalysisC37 } from '../entities/analysis-c37.entity';

@ObjectType()
export class AnalysisC37Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  month: string;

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
  realPerformance: number;

  @Field(() => Float)
  @AutoMap()
  normCompliancePercent: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: AnalysisC37): AnalysisC37Dto {
    const dto = new AnalysisC37Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.realPerformance = entity.realPerformance;
    dto.normCompliancePercent = entity.normCompliancePercent;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
