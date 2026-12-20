import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Form126_254 } from '../entities/form-126-254.entity';

@ObjectType()
export class Form126_254Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  year: number;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field({ nullable: true })
  @AutoMap()
  indicators1To33?: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Form126_254): Form126_254Dto {
    const dto = new Form126_254Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.equipmentCode = entity.equipmentCode;
    dto.indicators1To33 = entity.indicators1To33;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
