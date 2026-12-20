import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Form126_204 } from '../entities/form-126-204.entity';

@ObjectType()
export class Form126_204Dto {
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
  fhb: number;

  @Field()
  @AutoMap()
  fhe: number;

  @Field({ nullable: true })
  @AutoMap()
  columns1To11?: any;

  @Field()
  @AutoMap()
  isValid: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Form126_204): Form126_204Dto {
    const dto = new Form126_204Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.quarter = entity.quarter;
    dto.equipmentCode = entity.equipmentCode;
    dto.fhb = entity.fhb;
    dto.fhe = entity.fhe;
    dto.columns1To11 = entity.columns1To11;
    dto.isValid = entity.isValid;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
