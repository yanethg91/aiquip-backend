import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { T4Tag } from '../entities/t4.entity';

@ObjectType()
export class T4Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  workshop: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  componentNumber: string;

  @Field()
  @AutoMap()
  costCenter: string;

  @Field()
  @AutoMap()
  tagDate: Date;

  @Field()
  @AutoMap()
  responsible: string;

  @Field()
  @AutoMap()
  status: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: T4Tag): T4Dto {
    const dto = new T4Dto();
    dto.id = entity.id;
    dto.workshop = entity.workshop;
    dto.sigla = entity.sigla;
    dto.componentNumber = entity.componentNumber;
    dto.costCenter = entity.costCenter;
    dto.tagDate = entity.tagDate;
    dto.responsible = entity.responsible;
    dto.status = entity.status;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
