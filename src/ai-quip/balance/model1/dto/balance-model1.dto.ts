import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceModel1 } from '../entities/balance-model1.entity';

@ObjectType()
export class BalanceModel1Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  provinceCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  periodType: string;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  equipmentType: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  country: string;

  @Field({ nullable: true })
  @AutoMap()
  technicalParams?: any;

  @Field(() => Int)
  @AutoMap()
  unitPrice: number;

  @Field(() => Int)
  @AutoMap()
  consumptionIndex: number;

  @Field(() => Int)
  @AutoMap()
  totalInventory: number;

  @Field(() => Int)
  @AutoMap()
  paralyzedInventory: number;

  @Field(() => Int)
  @AutoMap()
  activePark: number;

  @Field(() => Int)
  @AutoMap()
  baseYearQuantity: number;

  @Field(() => Int)
  @AutoMap()
  baseYearValue: number;

  @Field(() => Int)
  @AutoMap()
  surplus: number;

  @Field(() => Int)
  @AutoMap()
  writeOffs: number;

  @Field(() => Int)
  @AutoMap()
  replacement: number;

  @Field(() => Int)
  @AutoMap()
  expansion: number;

  @Field(() => Int)
  @AutoMap()
  planYearTotalNeed: number;

  @Field(() => Int)
  @AutoMap()
  planYearToRepair: number;

  @Field(() => Int)
  @AutoMap()
  age0_4: number;

  @Field(() => Int)
  @AutoMap()
  age5_9: number;

  @Field(() => Int)
  @AutoMap()
  age10_14: number;

  @Field(() => Int)
  @AutoMap()
  age15plus: number;

  @Field(() => Int)
  @AutoMap()
  planInventoryValue: number;

  @Field()
  @AutoMap()
  isFrozen: boolean;

  @Field({ nullable: true })
  @AutoMap()
  certifiedBy?: string;

  @Field({ nullable: true })
  @AutoMap()
  certifiedDate?: Date;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: BalanceModel1): BalanceModel1Dto {
    const dto = new BalanceModel1Dto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.provinceCode = entity.provinceCode;
    dto.year = entity.year;
    dto.periodType = entity.periodType;
    dto.equipmentCode = entity.equipmentCode;
    dto.equipmentType = entity.equipmentType;
    dto.brandModel = entity.brandModel;
    dto.country = entity.country;
    dto.technicalParams = entity.technicalParams;
    dto.unitPrice = entity.unitPrice;
    dto.consumptionIndex = entity.consumptionIndex;
    dto.totalInventory = entity.totalInventory;
    dto.paralyzedInventory = entity.paralyzedInventory;
    dto.activePark = entity.activePark;
    dto.baseYearQuantity = entity.baseYearQuantity;
    dto.baseYearValue = entity.baseYearValue;
    dto.surplus = entity.surplus;
    dto.writeOffs = entity.writeOffs;
    dto.replacement = entity.replacement;
    dto.expansion = entity.expansion;
    dto.planYearTotalNeed = entity.planYearTotalNeed;
    dto.planYearToRepair = entity.planYearToRepair;
    dto.age0_4 = entity.age0_4;
    dto.age5_9 = entity.age5_9;
    dto.age10_14 = entity.age10_14;
    dto.age15plus = entity.age15plus;
    dto.planInventoryValue = entity.planInventoryValue;
    dto.isFrozen = entity.isFrozen;
    dto.certifiedBy = entity.certifiedBy;
    dto.certifiedDate = entity.certifiedDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
