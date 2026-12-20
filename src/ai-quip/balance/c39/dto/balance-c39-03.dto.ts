import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3903 } from '../entities/balance-c39-03.entity';

@ObjectType()
export class BalanceC3903Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field(() => Int)
  @AutoMap()
  parkCapacity: number;

  @Field(() => Int)
  @AutoMap()
  planDemand: number;

  @Field()
  @AutoMap()
  solution: string;

  @Field()
  @AutoMap()
  justification: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  quantity?: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: BalanceC3903): BalanceC3903Dto {
    const dto = new BalanceC3903Dto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.brandModel = entity.brandModel;
    dto.parkCapacity = entity.parkCapacity;
    dto.planDemand = entity.planDemand;
    dto.solution = entity.solution;
    dto.justification = entity.justification;
    dto.quantity = entity.quantity;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
