import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp6DailyControl, CycleService } from '../entities/mtp6.entity';

@ObjectType()
export class Mtp6Dto {
  @Field(() => Int)
  @AutoMap()
  id: number;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  date: Date;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  semester: string;

  @Field(() => Int)
  @AutoMap()
  dailyConsumption: number;

  @Field()
  @AutoMap()
  consumptionSource: string;

  @Field(() => Int)
  @AutoMap()
  accumulatedSinceLastMTL: number;

  @Field(() => Int)
  @AutoMap()
  monthlyTotal: number;

  @Field(() => [ObjectType], { nullable: true, description: 'Cycle services' })
  @AutoMap()
  cycleServices?: CycleService[];

  @Field({ nullable: true })
  @AutoMap()
  executedServiceCode?: string;

  @Field({ nullable: true })
  @AutoMap()
  executionDate?: Date;

  @Field()
  @AutoMap()
  accumulatedReset: boolean;

  @Field(() => Int)
  @AutoMap()
  accumulatedForRG: number;

  @Field()
  @AutoMap()
  rgSemester: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp6DailyControl): Mtp6Dto {
    const dto = new Mtp6Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.date = entity.date;
    dto.year = entity.year;
    dto.semester = entity.semester;
    dto.dailyConsumption = entity.dailyConsumption;
    dto.consumptionSource = entity.consumptionSource;
    dto.accumulatedSinceLastMTL = entity.accumulatedSinceLastMTL;
    dto.monthlyTotal = entity.monthlyTotal;
    dto.cycleServices = entity.cycleServices;
    dto.executedServiceCode = entity.executedServiceCode;
    dto.executionDate = entity.executionDate;
    dto.accumulatedReset = entity.accumulatedReset;
    dto.accumulatedForRG = entity.accumulatedForRG;
    dto.rgSemester = entity.rgSemester;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
