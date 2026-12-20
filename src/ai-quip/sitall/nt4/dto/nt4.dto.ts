import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt4ProductionOrder, ScheduledWork } from '../entities/nt4.entity';

@ObjectType()
export class Nt4Dto {
  @Field(() => Int)
  @AutoMap()
  id: number;

  @Field()
  @AutoMap()
  workshop: string;

  @Field()
  @AutoMap()
  period: string;

  @Field(() => [ObjectType], { nullable: true, description: 'Scheduled work' })
  @AutoMap()
  scheduledWork?: ScheduledWork[];

  @Field()
  @AutoMap()
  issueDate: Date;

  @Field()
  @AutoMap()
  status: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Nt4ProductionOrder): Nt4Dto {
    const dto = new Nt4Dto();
    dto.id = entity.id;
    dto.workshop = entity.workshop;
    dto.period = entity.period;
    dto.scheduledWork = entity.scheduledWork;
    dto.issueDate = entity.issueDate;
    dto.status = entity.status;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
