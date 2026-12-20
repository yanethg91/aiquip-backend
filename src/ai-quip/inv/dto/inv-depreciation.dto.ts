import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { InvDepreciation } from '../entities/inv-depreciation.entity';

@ObjectType()
export class InvDepreciationDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  year: string;

  @Field(() => Float)
  @AutoMap()
  initialValue: number;

  @Field(() => Float)
  @AutoMap()
  appraisalValue: number;

  @Field(() => Float)
  @AutoMap()
  majorRepairCost: number;

  @Field(() => Float)
  @AutoMap()
  accumulatedDepreciation: number;

  @Field(() => Float)
  @AutoMap()
  annualRate: number;

  @Field(() => Float)
  @AutoMap()
  bookValue: number;

  @Field(() => Float)
  @AutoMap()
  residualValue: number;

  @Field()
  @AutoMap()
  isCalculated: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvDepreciation): InvDepreciationDto {
    const dto = new InvDepreciationDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.year = entity.year;
    dto.initialValue = entity.initialValue;
    dto.appraisalValue = entity.appraisalValue;
    dto.majorRepairCost = entity.majorRepairCost;
    dto.accumulatedDepreciation = entity.accumulatedDepreciation;
    dto.annualRate = entity.annualRate;
    dto.bookValue = entity.bookValue;
    dto.residualValue = entity.residualValue;
    dto.isCalculated = entity.isCalculated;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
