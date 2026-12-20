import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Form126_241 } from '../entities/form-126-241.entity';

@ObjectType()
export class Form126_241Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  year: number;

  @Field()
  @AutoMap()
  quarter: number;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  physicalProduction: number;

  @Field({ nullable: true })
  @AutoMap()
  columns1To11?: any;

  @Field()
  @AutoMap()
  averageNorm: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Form126_241): Form126_241Dto {
    const dto = new Form126_241Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.quarter = entity.quarter;
    dto.equipmentCode = entity.equipmentCode;
    dto.physicalProduction = entity.physicalProduction;
    dto.columns1To11 = entity.columns1To11;
    dto.averageNorm = entity.averageNorm;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
