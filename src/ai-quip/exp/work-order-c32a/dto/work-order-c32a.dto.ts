import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { WorkOrderC32A } from '../entities/work-order-c32a.entity';

@ObjectType()
export class WorkOrderC32ADto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  date: string;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  company: string;

  @Field()
  @AutoMap()
  brigade: string;

  @Field()
  @AutoMap()
  work: string;

  @Field()
  @AutoMap()
  operator: string;

  @Field()
  @AutoMap()
  chapilla: string;

  @Field({ nullable: true })
  @AutoMap()
  operations?: any;

  @Field(() => Float)
  @AutoMap()
  fuelSupplied: number;

  @Field(() => Float)
  @AutoMap()
  fheDaily: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: WorkOrderC32A): WorkOrderC32ADto {
    const dto = new WorkOrderC32ADto();
    dto.id = entity.id;
    dto.date = entity.date;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.company = entity.company;
    dto.brigade = entity.brigade;
    dto.work = entity.work;
    dto.operator = entity.operator;
    dto.chapilla = entity.chapilla;
    dto.operations = entity.operations;
    dto.fuelSupplied = entity.fuelSupplied;
    dto.fheDaily = entity.fheDaily;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
