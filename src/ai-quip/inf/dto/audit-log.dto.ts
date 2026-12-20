import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { AuditLog } from '../entities/audit-log.entity';

@ObjectType()
export class AuditLogDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityType: string;

  @Field()
  @AutoMap()
  entityId: string;

  @Field()
  @AutoMap()
  action: string;

  @Field({ nullable: true })
  @AutoMap()
  oldValues?: any;

  @Field({ nullable: true })
  @AutoMap()
  newValues?: any;

  @Field()
  @AutoMap()
  userId: string;

  @Field()
  @AutoMap()
  timestamp: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: AuditLog): AuditLogDto {
    const dto = new AuditLogDto();
    dto.id = entity.id;
    dto.entityType = entity.entityType;
    dto.entityId = entity.entityId;
    dto.action = entity.action;
    dto.oldValues = entity.oldValues;
    dto.newValues = entity.newValues;
    dto.userId = entity.userId;
    dto.timestamp = entity.timestamp;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
