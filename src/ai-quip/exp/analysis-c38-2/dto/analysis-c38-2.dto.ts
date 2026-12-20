import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AnalysisC38_2 } from '../entities/analysis-c38-2.entity';

@ObjectType()
export class AnalysisC38_2Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  month: string;

  @Field(() => Float)
  @AutoMap()
  shiftCoefficient: number;

  @Field({ nullable: true })
  @AutoMap()
  percentageIndicatorsOnFhe?: any;

  @Field(() => Float)
  @AutoMap()
  capacityUtilization: number;

  @Field(() => Float)
  @AutoMap()
  performancePerLiter: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: AnalysisC38_2): AnalysisC38_2Dto {
    const dto = new AnalysisC38_2Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.shiftCoefficient = entity.shiftCoefficient;
    dto.percentageIndicatorsOnFhe = entity.percentageIndicatorsOnFhe;
    dto.capacityUtilization = entity.capacityUtilization;
    dto.performancePerLiter = entity.performancePerLiter;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
