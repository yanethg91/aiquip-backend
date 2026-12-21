import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CycleService } from '../entities/mtp6.entity';

/** Servicio de ciclo MTP-6 (salida GraphQL de mtp6CycleServices). */
@ObjectType('Mtp6CycleService')
export class Mtp6CycleServiceDto {
  @Field(() => Float)
  order: number;

  @Field()
  serviceCode: string;

  @Field()
  serviceName: string;

  @Field(() => Float)
  targetAccumulated: number;

  @Field(() => Float)
  intervalFromPrevious: number;

  @Field()
  isLubrication: boolean;

  @Field()
  isMaintenance: boolean;

  @Field()
  isRG: boolean;

  @Field(() => [String], { nullable: true })
  coincidentServices?: string[];

  static fromCycle(c: CycleService): Mtp6CycleServiceDto {
    const dto = new Mtp6CycleServiceDto();
    dto.order = c.order;
    dto.serviceCode = c.serviceCode;
    dto.serviceName = c.serviceName;
    dto.targetAccumulated = c.targetAccumulated;
    dto.intervalFromPrevious = c.intervalFromPrevious;
    dto.isLubrication = c.isLubrication;
    dto.isMaintenance = c.isMaintenance;
    dto.isRG = c.isRG;
    dto.coincidentServices = c.coincidentServices ?? [];
    return dto;
  }
}
