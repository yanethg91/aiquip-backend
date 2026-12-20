import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import {
  Nt2WorkOrder,
  LaborRecord,
  MaterialRecord,
  WorkshopTimeRecord,
} from '../entities/nt2.entity';

@ObjectType()
export class Nt2Dto {
  @Field(() => Int)
  @AutoMap()
  id: number;

  @Field()
  @AutoMap()
  workOrderNumber: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  workshop: string;

  @Field()
  @AutoMap()
  startDate: Date;

  @Field({ nullable: true })
  @AutoMap()
  endDate?: Date;

  @Field()
  @AutoMap()
  requestedWork: string;

  @Field({ nullable: true })
  @AutoMap()
  technicalConclusions?: string;

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Labores por trabajador',
  })
  @AutoMap()
  labors?: LaborRecord[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Materiales y piezas',
  })
  @AutoMap()
  materials?: MaterialRecord[];

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Tiempos de taller',
  })
  @AutoMap()
  workshopTimes?: WorkshopTimeRecord[];

  @Field(() => Int)
  @AutoMap()
  laborCost: number;

  @Field(() => Int)
  @AutoMap()
  materialsCost: number;

  @Field(() => Int)
  @AutoMap()
  workshopOverheadCost: number;

  @Field(() => Int)
  @AutoMap()
  totalCost: number;

  @Field()
  @AutoMap()
  status: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Nt2WorkOrder): Nt2Dto {
    const dto = new Nt2Dto();
    dto.id = entity.id;
    dto.workOrderNumber = entity.workOrderNumber;
    dto.sigla = entity.sigla;
    dto.workshop = entity.workshop;
    dto.startDate = entity.startDate;
    dto.endDate = entity.endDate;
    dto.requestedWork = entity.requestedWork;
    dto.technicalConclusions = entity.technicalConclusions;
    dto.labors = entity.labors;
    dto.materials = entity.materials;
    dto.workshopTimes = entity.workshopTimes;
    dto.laborCost = entity.laborCost;
    dto.materialsCost = entity.materialsCost;
    dto.workshopOverheadCost = entity.workshopOverheadCost;
    dto.totalCost = entity.totalCost;
    dto.status = entity.status;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
