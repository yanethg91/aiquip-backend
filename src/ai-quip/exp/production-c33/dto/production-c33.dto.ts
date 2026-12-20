import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { ProductionC33 } from '../entities/production-c33.entity';

@ObjectType()
export class ProductionC33Dto {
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
  productionByNorm: number;

  @Field(() => Float)
  @AutoMap()
  percentageCompliance: number;

  @Field({ nullable: true })
  @AutoMap()
  monthlyTotalsPerCausal?: any;

  @Field(() => Float)
  @AutoMap()
  percentageVsFhe: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: ProductionC33): ProductionC33Dto {
    const dto = new ProductionC33Dto();
    dto.id = entity.id;
    dto.year = entity.year;
    dto.month = entity.month;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.productionByNorm = entity.productionByNorm;
    dto.percentageCompliance = entity.percentageCompliance;
    dto.monthlyTotalsPerCausal = entity.monthlyTotalsPerCausal;
    dto.percentageVsFhe = entity.percentageVsFhe;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
