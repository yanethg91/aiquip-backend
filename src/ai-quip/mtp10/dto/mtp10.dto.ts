import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp10Warning } from '../entities/mtp10.entity';

@ObjectType()
export class Mtp10Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  workshop: string;

  @Field()
  @AutoMap()
  plannedDate: Date;

  @Field({ nullable: true })
  @AutoMap()
  arrivalDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  arrivalTime?: string;

  @Field({ nullable: true })
  @AutoMap()
  departureDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  departureTime?: string;

  @Field()
  @AutoMap()
  workOrderNumber: string;

  @Field()
  @AutoMap()
  serviceToExecute: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  kmCycle?: number;

  @Field(() => [String], { nullable: true })
  @AutoMap()
  coincidentLubrications?: string[];

  @Field(() => Int, { nullable: true })
  @AutoMap()
  previousRGCount?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  accumulatedSinceLastRG?: number;

  @Field({ nullable: true })
  @AutoMap()
  lastRGDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  lastMotorDate?: Date;

  @Field()
  @AutoMap()
  sentToEnterprise30Days: boolean;

  @Field({ nullable: true })
  @AutoMap()
  sentToEnterpriseDate?: Date;

  @Field()
  @AutoMap()
  status: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp10Warning): Mtp10Dto {
    const dto = new Mtp10Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.workshop = entity.workshop;
    dto.plannedDate = entity.plannedDate;
    dto.arrivalDate = entity.arrivalDate;
    dto.arrivalTime = entity.arrivalTime;
    dto.departureDate = entity.departureDate;
    dto.departureTime = entity.departureTime;
    dto.workOrderNumber = entity.workOrderNumber;
    dto.serviceToExecute = entity.serviceToExecute;
    dto.kmCycle = entity.kmCycle;
    dto.coincidentLubrications = entity.coincidentLubrications;
    dto.previousRGCount = entity.previousRGCount;
    dto.accumulatedSinceLastRG = entity.accumulatedSinceLastRG;
    dto.lastRGDate = entity.lastRGDate;
    dto.lastMotorDate = entity.lastMotorDate;
    dto.sentToEnterprise30Days = entity.sentToEnterprise30Days;
    dto.sentToEnterpriseDate = entity.sentToEnterpriseDate;
    dto.status = entity.status;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
