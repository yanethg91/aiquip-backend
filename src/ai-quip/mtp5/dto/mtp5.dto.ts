import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import {
  Mtp5Aggregate,
  MotorRecord,
  MotorSubstitution,
  AggregateRecord,
  AccessoryRecord,
} from '../entities/mtp5.entity';

@ObjectType()
export class Mtp5Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field({ nullable: true })
  @AutoMap()
  mainMotor?: MotorRecord;

  @Field(() => [Object], {
    nullable: true,
    description: 'Motor substitutions',
  })
  @AutoMap()
  motorSubstitutions: MotorSubstitution[];

  @Field(() => [Object], {
    nullable: true,
    description: 'Major aggregates',
  })
  @AutoMap()
  majorAggregates: AggregateRecord[];

  @Field(() => [Object], { nullable: true, description: 'Accessories' })
  @AutoMap()
  accessories: AccessoryRecord[];

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp5Aggregate): Mtp5Dto {
    const dto = new Mtp5Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.mainMotor = entity.mainMotor;
    dto.motorSubstitutions = entity.motorSubstitutions;
    dto.majorAggregates = entity.majorAggregates;
    dto.accessories = entity.accessories;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
