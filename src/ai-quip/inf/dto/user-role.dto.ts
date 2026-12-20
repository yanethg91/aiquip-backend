import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { UserRole } from '../entities/user-role.entity';

@ObjectType()
export class UserRoleDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  roleName: string;

  @Field()
  @AutoMap()
  level: string;

  @Field()
  @AutoMap()
  permissions: string[];

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: UserRole): UserRoleDto {
    const dto = new UserRoleDto();
    dto.id = entity.id;
    dto.roleName = entity.roleName;
    dto.level = entity.level;
    dto.permissions = entity.permissions;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
