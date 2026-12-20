import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { AnalysisC35 } from '../entities/analysis-c35.entity';

@ObjectType()
export class AnalysisC35Dto {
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
  brigade: string;

  @Field({ nullable: true })
  @AutoMap()
  chargeableTimeByWork?: any;

  @Field({ nullable: true })
  @AutoMap()
  chargeableTimeByEquipment?: any;

  @Field(() => Float)
  @AutoMap()
  tariffApplied: number;

  @Field({ nullable: true })
  @AutoMap()
  verticalBalancing?: any;

  @Field({ nullable: true })
  @AutoMap()
  horizontalBalancing?: any;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: AnalysisC35): AnalysisC35Dto {
    const dto = new AnalysisC35Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.brigade = entity.brigade;
    dto.chargeableTimeByWork = entity.chargeableTimeByWork;
    dto.chargeableTimeByEquipment = entity.chargeableTimeByEquipment;
    dto.tariffApplied = entity.tariffApplied;
    dto.verticalBalancing = entity.verticalBalancing;
    dto.horizontalBalancing = entity.horizontalBalancing;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
