import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp9MonthlyReport } from '../entities/mtp9.entity';

@ObjectType()
export class Mtp9Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  serviceType: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  month: string;

  @Field(() => Int)
  @AutoMap()
  monthlyPlan: number;

  @Field(() => Int)
  @AutoMap()
  realNeed: number;

  @Field(() => Int)
  @AutoMap()
  executed: number;

  @Field(() => Int)
  @AutoMap()
  planCompliance: number;

  @Field(() => Int)
  @AutoMap()
  needResponse: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp9MonthlyReport): Mtp9Dto {
    const dto = new Mtp9Dto();
    dto.id = entity.id;
    dto.brandModel = entity.brandModel;
    dto.serviceType = entity.serviceType;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.monthlyPlan = entity.monthlyPlan;
    dto.realNeed = entity.realNeed;
    dto.executed = entity.executed;
    dto.planCompliance = entity.planCompliance;
    dto.needResponse = entity.needResponse;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
