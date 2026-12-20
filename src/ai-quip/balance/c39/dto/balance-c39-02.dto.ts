import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3902 } from '../entities/balance-c39-02.entity';

@ObjectType()
export class BalanceC3902Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field(() => Int)
  @AutoMap()
  shiftCoefficient: number;

  @Field(() => Int)
  @AutoMap()
  rgIndex: number;

  @Field(() => Int)
  @AutoMap()
  mtpIndex: number;

  @Field(() => Int)
  @AutoMap()
  breakdownIndex: number;

  @Field(() => Int)
  @AutoMap()
  availableHours: number;

  @Field(() => Int)
  @AutoMap()
  techAvailability: number;

  @Field(() => Int)
  @AutoMap()
  productiveUtilization: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  productivity?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  mbPerMmp?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  mbPer1000t?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  eehp?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  vpm?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  eemb?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  mechanizedWorkValue?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  mechanizationGrade?: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: BalanceC3902): BalanceC3902Dto {
    const dto = new BalanceC3902Dto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.shiftCoefficient = entity.shiftCoefficient;
    dto.rgIndex = entity.rgIndex;
    dto.mtpIndex = entity.mtpIndex;
    dto.breakdownIndex = entity.breakdownIndex;
    dto.availableHours = entity.availableHours;
    dto.techAvailability = entity.techAvailability;
    dto.productiveUtilization = entity.productiveUtilization;
    dto.productivity = entity.productivity;
    dto.mbPerMmp = entity.mbPerMmp;
    dto.mbPer1000t = entity.mbPer1000t;
    dto.eehp = entity.eehp;
    dto.vpm = entity.vpm;
    dto.eemb = entity.eemb;
    dto.mechanizedWorkValue = entity.mechanizedWorkValue;
    dto.mechanizationGrade = entity.mechanizationGrade;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
