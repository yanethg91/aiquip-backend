import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvOperatorAssignment } from '../entities/inv-operator-assignment.entity';

@ObjectType()
export class InvOperatorAssignmentDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  operatorName: string;

  @Field({ nullable: true })
  @AutoMap()
  laborFile?: string;

  @Field()
  @AutoMap()
  fromDate: Date;

  @Field({ nullable: true })
  @AutoMap()
  toDate?: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvOperatorAssignment): InvOperatorAssignmentDto {
    const dto = new InvOperatorAssignmentDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.operatorName = entity.operatorName;
    dto.laborFile = entity.laborFile;
    dto.fromDate = entity.fromDate;
    dto.toDate = entity.toDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
