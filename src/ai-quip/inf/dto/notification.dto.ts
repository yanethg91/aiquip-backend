import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Notification } from '../entities/notification.entity';

@ObjectType()
export class NotificationDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  type: string;

  @Field()
  @AutoMap()
  title: string;

  @Field()
  @AutoMap()
  message: string;

  @Field({ nullable: true })
  @AutoMap()
  entityCode?: string;

  @Field({ nullable: true })
  @AutoMap()
  year?: string;

  @Field()
  @AutoMap()
  readStatus: boolean;

  @Field()
  @AutoMap()
  targetUser: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Notification): NotificationDto {
    const dto = new NotificationDto();
    dto.id = entity.id;
    dto.type = entity.type;
    dto.title = entity.title;
    dto.message = entity.message;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.readStatus = entity.readStatus;
    dto.targetUser = entity.targetUser;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
