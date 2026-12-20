import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import {
  Mtp1AnnualPlan,
  YearConsumption,
  MonthlyConsumption,
  MonthlyPlan,
  PlannedService,
  PendingRG,
} from '../entities/mtp1.entity';

@ObjectType()
export class Mtp1Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  planYear: string;

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Consumos de los dos años anteriores',
  })
  @AutoMap()
  previousTwoYears?: YearConsumption[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Primer semestre año en curso',
  })
  @AutoMap()
  firstSemesterCurrent?: MonthlyConsumption[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Estimados año en curso por mes',
  })
  @AutoMap()
  estimatedCurrentYear?: MonthlyPlan[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Estimados año plan por mes',
  })
  @AutoMap()
  estimatedPlanYear?: MonthlyPlan[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Servicios planificados por tipo y mes',
  })
  @AutoMap()
  plannedServices?: PlannedService[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'RG vencidas pendientes',
  })
  @AutoMap()
  pendingRGs?: PendingRG[];

  @Field()
  @AutoMap()
  status: string;

  @Field({ nullable: true })
  @AutoMap()
  approvedBy?: string;

  @Field({ nullable: true })
  @AutoMap()
  approvedDate?: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp1AnnualPlan): Mtp1Dto {
    const dto = new Mtp1Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.planYear = entity.planYear;
    dto.previousTwoYears = entity.previousTwoYears;
    dto.firstSemesterCurrent = entity.firstSemesterCurrent;
    dto.estimatedCurrentYear = entity.estimatedCurrentYear;
    dto.estimatedPlanYear = entity.estimatedPlanYear;
    dto.plannedServices = entity.plannedServices;
    dto.pendingRGs = entity.pendingRGs;
    dto.status = entity.status;
    dto.approvedBy = entity.approvedBy;
    dto.approvedDate = entity.approvedDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
