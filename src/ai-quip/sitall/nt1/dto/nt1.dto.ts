import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt1Reception, ComponentCondition } from '../entities/nt1.entity';

@ObjectType()
export class Nt1Dto {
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
  receptionDate: Date;

  @Field()
  @AutoMap()
  receptionTime: string;

  @Field()
  @AutoMap()
  equipmentCondition: string;

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Component conditions',
  })
  @AutoMap()
  componentsCondition?: ComponentCondition[];

  @Field()
  @AutoMap()
  status: string;

  @Field({ nullable: true })
  @AutoMap()
  deliveryDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  deliveryTime?: string;

  @Field({ nullable: true })
  @AutoMap()
  deliveryCondition?: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Nt1Reception): Nt1Dto {
    const dto = new Nt1Dto();
    dto.id = entity.id;
    dto.workOrderNumber = entity.workOrderNumber;
    dto.sigla = entity.sigla;
    dto.receptionDate = entity.receptionDate;
    dto.receptionTime = entity.receptionTime;
    dto.equipmentCondition = entity.equipmentCondition;
    dto.componentsCondition = entity.componentsCondition;
    dto.status = entity.status;
    dto.deliveryDate = entity.deliveryDate;
    dto.deliveryTime = entity.deliveryTime;
    dto.deliveryCondition = entity.deliveryCondition;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
