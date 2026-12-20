import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import {
  Mtp42Record,
  ConsumptionEquivalence,
  UserAssignment,
} from '../entities/mtp4-2.entity';

@ObjectType()
export class Mtp42Dto {
  @Field(() => Int)
  @AutoMap()
  id: number;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  category: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  complexity?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  weight?: number;

  @Field({ nullable: true })
  @AutoMap()
  wheelsTires?: string;

  @Field()
  @AutoMap()
  energyType: string;

  @Field(() => [ObjectType], {
    nullable: true,
    description: 'Consumption equivalences',
  })
  @AutoMap()
  consumptionEquivalences?: ConsumptionEquivalence[];

  @Field(() => [ObjectType], { nullable: true, description: 'User history' })
  @AutoMap()
  userHistory?: UserAssignment[];

  @Field()
  @AutoMap()
  expeditionDate: Date;

  @Field()
  @AutoMap()
  isActive: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp42Record): Mtp42Dto {
    const dto = new Mtp42Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.category = entity.category;
    dto.complexity = entity.complexity;
    dto.weight = entity.weight;
    dto.wheelsTires = entity.wheelsTires;
    dto.energyType = entity.energyType;
    dto.consumptionEquivalences = entity.consumptionEquivalences;
    dto.userHistory = entity.userHistory;
    dto.expeditionDate = entity.expeditionDate;
    dto.isActive = entity.isActive;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
