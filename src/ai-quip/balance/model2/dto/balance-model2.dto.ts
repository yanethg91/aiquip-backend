import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceModel2 } from '../entities/balance-model2.entity';

@ObjectType()
export class BalanceModel2Dto {
  @Field()
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  entityCode: string;

  @Field()
  @AutoMap()
  year: string;

  @Field()
  @AutoMap()
  columnType: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f1?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f2?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f3?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f4?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f5?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f6?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f7?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f8?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f9?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f10?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f11?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f12?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f13?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f14?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f15?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f16?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f17?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f18?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f19?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f20?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f21?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f22?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f23?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f24?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f25?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f26?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f27?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f28?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f29?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f30?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f31?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f32?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  f33?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  diffPlanBase?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  ratioPlanBase?: number;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: BalanceModel2): BalanceModel2Dto {
    const dto = new BalanceModel2Dto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.year = entity.year;
    dto.columnType = entity.columnType;
    dto.f1 = entity.f1;
    dto.f2 = entity.f2;
    dto.f3 = entity.f3;
    dto.f4 = entity.f4;
    dto.f5 = entity.f5;
    dto.f6 = entity.f6;
    dto.f7 = entity.f7;
    dto.f8 = entity.f8;
    dto.f9 = entity.f9;
    dto.f10 = entity.f10;
    dto.f11 = entity.f11;
    dto.f12 = entity.f12;
    dto.f13 = entity.f13;
    dto.f14 = entity.f14;
    dto.f15 = entity.f15;
    dto.f16 = entity.f16;
    dto.f17 = entity.f17;
    dto.f18 = entity.f18;
    dto.f19 = entity.f19;
    dto.f20 = entity.f20;
    dto.f21 = entity.f21;
    dto.f22 = entity.f22;
    dto.f23 = entity.f23;
    dto.f24 = entity.f24;
    dto.f25 = entity.f25;
    dto.f26 = entity.f26;
    dto.f27 = entity.f27;
    dto.f28 = entity.f28;
    dto.f29 = entity.f29;
    dto.f30 = entity.f30;
    dto.f31 = entity.f31;
    dto.f32 = entity.f32;
    dto.f33 = entity.f33;
    dto.diffPlanBase = entity.diffPlanBase;
    dto.ratioPlanBase = entity.ratioPlanBase;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
