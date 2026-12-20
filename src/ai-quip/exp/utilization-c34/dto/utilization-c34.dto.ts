import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { UtilizationC34 } from '../entities/utilization-c34.entity';

@ObjectType()
export class UtilizationC34Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  month: string;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  equipmentType: string;

  @Field(() => Float)
  @AutoMap()
  totalHoursProductive: number;

  @Field({ nullable: true })
  @AutoMap()
  columns1To15?: any;

  @Field({ nullable: true })
  @AutoMap()
  logicalArithmeticRevisions?: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: UtilizationC34): UtilizationC34Dto {
    const dto = new UtilizationC34Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.totalHoursProductive = entity.totalHoursProductive;
    dto.columns1To15 = entity.columns1To15;
    dto.logicalArithmeticRevisions = entity.logicalArithmeticRevisions;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
