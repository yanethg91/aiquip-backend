import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { HistoricalSeries } from '../entities/historical-series.entity';

@ObjectType()
export class HistoricalSeriesDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  periodType: string;

  @Field()
  @AutoMap()
  seriesType: string;

  @Field()
  @AutoMap()
  values: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: HistoricalSeries): HistoricalSeriesDto {
    const dto = new HistoricalSeriesDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.periodType = entity.periodType;
    dto.seriesType = entity.seriesType;
    dto.values = entity.values;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
