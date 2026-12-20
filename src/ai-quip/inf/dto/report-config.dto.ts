import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { ReportConfig } from '../entities/report-config.entity';

@ObjectType()
export class ReportConfigDto {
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
  reportType: string;

  @Field({ nullable: true })
  @AutoMap()
  selectedFields?: string[];

  @Field({ nullable: true })
  @AutoMap()
  criteria?: any;

  @Field({ nullable: true })
  @AutoMap()
  ordering?: any;

  @Field({ nullable: true })
  @AutoMap()
  filters?: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: ReportConfig): ReportConfigDto {
    const dto = new ReportConfigDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.periodType = entity.periodType;
    dto.reportType = entity.reportType;
    dto.selectedFields = entity.selectedFields;
    dto.criteria = entity.criteria;
    dto.ordering = entity.ordering;
    dto.filters = entity.filters;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
