import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvWeeklyParalysis } from '../entities/inv-weekly-paralysis.entity';

@ObjectType()
export class InvWeeklyParalysisDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  typeCode: string;

  @Field()
  @AutoMap()
  weekNumber: number;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  totalInventory: number;

  @Field()
  @AutoMap()
  paralyzedInventory: number;

  @Field()
  @AutoMap()
  activePark: number;

  @Field()
  @AutoMap()
  inventoryValue: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvWeeklyParalysis): InvWeeklyParalysisDto {
    const dto = new InvWeeklyParalysisDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.typeCode = entity.typeCode;
    dto.weekNumber = entity.weekNumber;
    dto.year = entity.year;
    dto.totalInventory = entity.totalInventory;
    dto.paralyzedInventory = entity.paralyzedInventory;
    dto.activePark = entity.activePark;
    dto.inventoryValue = entity.inventoryValue;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
