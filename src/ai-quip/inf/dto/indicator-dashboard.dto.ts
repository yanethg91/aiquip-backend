import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { IndicatorDashboard } from '../entities/indicator-dashboard.entity';

@ObjectType()
export class IndicatorDashboardDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  indicatorCode: string;

  @Field()
  @AutoMap()
  value: number;

  @Field()
  @AutoMap()
  period: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: IndicatorDashboard): IndicatorDashboardDto {
    const dto = new IndicatorDashboardDto();
    dto.id = entity.id;
    dto.indicatorCode = entity.indicatorCode;
    dto.value = entity.value;
    dto.period = entity.period;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
