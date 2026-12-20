import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3901 } from '../entities/balance-c39-01.entity';

@ObjectType()
export class BalanceC3901Dto {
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
  realCapacity: number;

  @Field(() => Int)
  @AutoMap()
  capacityValue: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  activePark?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  inventoryValue?: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: BalanceC3901): BalanceC3901Dto {
    const dto = new BalanceC3901Dto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.brandModel = entity.brandModel;
    dto.realCapacity = entity.realCapacity;
    dto.capacityValue = entity.capacityValue;
    dto.activePark = entity.activePark;
    dto.inventoryValue = entity.inventoryValue;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
