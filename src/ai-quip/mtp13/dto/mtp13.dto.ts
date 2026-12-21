import { AutoMap } from '@automapper/classes';
import { Field, ID, Int, ObjectType } from '@nestjs/graphql';
import { Mtp13TireBattery } from '../entities/mtp13.entity';

@ObjectType()
export class Mtp13Dto {
  @Field(() => ID)
  @AutoMap()
  id: string;

  @Field()
  @AutoMap()
  sigla: string;

  @Field()
  @AutoMap()
  serialNumber: string;

  @Field()
  @AutoMap()
  type: string;

  @Field()
  @AutoMap()
  installationDate: Date;

  @Field()
  @AutoMap()
  installationReason: string;

  @Field({ nullable: true })
  @AutoMap()
  removalDate?: Date;

  @Field({ nullable: true })
  @AutoMap()
  removalReason?: string;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  durationKm?: number;

  @Field(() => Int, { nullable: true })
  @AutoMap()
  durationLiters?: number;

  @Field()
  @AutoMap()
  status: string;

  @Field()
  @AutoMap()
  createdAt: Date;

  @Field()
  @AutoMap()
  updatedAt: Date;

  static fromEntity(entity: Mtp13TireBattery): Mtp13Dto {
    const dto = new Mtp13Dto();
    dto.id = entity.id;
    dto.sigla = entity.sigla;
    dto.serialNumber = entity.serialNumber;
    dto.type = entity.type;
    dto.installationDate = entity.installationDate;
    dto.installationReason = entity.installationReason;
    dto.removalDate = entity.removalDate;
    dto.removalReason = entity.removalReason;
    dto.durationKm = entity.durationKm;
    dto.durationLiters = entity.durationLiters;
    dto.status = entity.status;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
