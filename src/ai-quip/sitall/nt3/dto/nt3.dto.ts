import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Nt3OrderRegister } from '../entities/nt3.entity';

@ObjectType()
export class Nt3Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  workshop: string;

  @Field()
  @AutoMap()
  workOrderNumber: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  registrationDate: Date;

  @Field()
  @AutoMap()
  status: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  relatedNt2Id?: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Nt3OrderRegister): Nt3Dto {
    const dto = new Nt3Dto();
    dto.id = entity.id;
    dto.workshop = entity.workshop;
    dto.workOrderNumber = entity.workOrderNumber;
    dto.sigla = entity.sigla;
    dto.registrationDate = entity.registrationDate;
    dto.status = entity.status;
    dto.relatedNt2Id = entity.relatedNt2Id;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
