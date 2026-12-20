import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvTechnicalSheet } from '../entities/inv-technical-sheet.entity';

@ObjectType()
export class InvTechnicalSheetDto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field({ nullable: true })
  @AutoMap()
  baseParameters?: any;

  @Field({ nullable: true })
  @AutoMap()
  motorBrand?: string;

  @Field({ nullable: true })
  @AutoMap()
  motorModel?: string;

  @Field({ nullable: true })
  @AutoMap()
  motorPower?: number;

  @Field({ nullable: true })
  @AutoMap()
  motorSerial?: string;

  @Field()
  @AutoMap()
  consumptionIndex: number;

  @Field({ nullable: true })
  @AutoMap()
  complexity?: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: InvTechnicalSheet): InvTechnicalSheetDto {
    const dto = new InvTechnicalSheetDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.baseParameters = entity.baseParameters;
    dto.motorBrand = entity.motorBrand;
    dto.motorModel = entity.motorModel;
    dto.motorPower = entity.motorPower;
    dto.motorSerial = entity.motorSerial;
    dto.consumptionIndex = entity.consumptionIndex;
    dto.complexity = entity.complexity;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
