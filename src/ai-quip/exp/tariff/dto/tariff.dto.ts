import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Tariff } from '../entities/tariff.entity';

@ObjectType()
export class TariffDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  equipmentCode: string;

  @Field()
  @AutoMap()
  brandModel: string;

  @Field()
  @AutoMap()
  equipmentType: string;

  @Field({ nullable: true })
  @AutoMap()
  columns1To15?: any;

  @Field()
  @AutoMap()
  withOperator: boolean;

  @Field()
  @AutoMap()
  withoutOperator: boolean;

  @Field()
  @AutoMap()
  withFuel: boolean;

  @Field()
  @AutoMap()
  withoutFuel: boolean;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Tariff): TariffDto {
    const dto = new TariffDto();
    dto.id = entity.id;
    dto.equipmentCode = entity.equipmentCode;
    dto.brandModel = entity.brandModel;
    dto.equipmentType = entity.equipmentType;
    dto.columns1To15 = entity.columns1To15;
    dto.withOperator = entity.withOperator;
    dto.withoutOperator = entity.withoutOperator;
    dto.withFuel = entity.withFuel;
    dto.withoutFuel = entity.withoutFuel;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
