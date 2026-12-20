import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AnalysisC38_1 } from '../entities/analysis-c38-1.entity';

@ObjectType()
export class AnalysisC38_1Dto {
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
  grossHourlyFund: number;

  @Field(() => Float)
  @AutoMap()
  fhe: number;

  @Field(() => Float)
  @AutoMap()
  productiveHours: number;

  @Field(() => Float)
  @AutoMap()
  otherProductiveTimes: number;

  @Field(() => Float)
  @AutoMap()
  rg: number;

  @Field(() => Float)
  @AutoMap()
  mto: number;

  @Field({ nullable: true })
  @AutoMap()
  interruptions?: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: AnalysisC38_1): AnalysisC38_1Dto {
    const dto = new AnalysisC38_1Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.grossHourlyFund = entity.grossHourlyFund;
    dto.fhe = entity.fhe;
    dto.productiveHours = entity.productiveHours;
    dto.otherProductiveTimes = entity.otherProductiveTimes;
    dto.rg = entity.rg;
    dto.mto = entity.mto;
    dto.interruptions = entity.interruptions;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
