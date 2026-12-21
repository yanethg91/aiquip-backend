import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp11FuelLogbook } from '../entities/mtp11.entity';

@ObjectType()
export class Mtp11Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  date: Date;

  @Field(() => Int)
  @AutoMap()
  fuelSupplied: number;

  @Field()
  @AutoMap()
  fuelType: string;

  @Field({ nullable: true })
  @AutoMap()
  supplier?: string;

  @Field({ nullable: true })
  @AutoMap()
  observations?: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  static fromEntity(entity: Mtp11FuelLogbook): Mtp11Dto {
    const dto = new Mtp11Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.date = entity.date;
    dto.fuelSupplied = entity.fuelSupplied;
    dto.fuelType = entity.fuelType;
    dto.supplier = entity.supplier;
    dto.observations = entity.observations;
    dto.createdAt = entity.createdAt;
    return dto;
  }
}
