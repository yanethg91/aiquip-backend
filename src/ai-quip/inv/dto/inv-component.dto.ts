import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { InvComponent } from '../entities/inv-component.entity';

@ObjectType()
export class InvComponentDto {
  @Field() @AutoMap() id: string;
  @Field() @AutoMap() entityCode: string;
  @Field() @AutoMap() sigla: string;
  @Field() @AutoMap() componentType: 'MOTOR' | 'AGREGADO' | 'OTRO';
  @Field({ nullable: true }) @AutoMap() componentSerial?: string;
  @Field({ nullable: true }) @AutoMap() componentState?: string;
  @Field({ nullable: true }) @AutoMap() deliveryDate?: Date;
  @Field() @AutoMap() createdAt: Date;
  @Field() @AutoMap() updatedAt: Date;

  static fromEntity(entity: InvComponent): InvComponentDto {
    const dto = new InvComponentDto();
    dto.id = entity.id;
    dto.entityCode = entity.entityCode;
    dto.sigla = entity.sigla;
    dto.componentType = entity.componentType;
    dto.componentSerial = entity.componentSerial;
    dto.componentState = entity.componentState;
    dto.deliveryDate = entity.deliveryDate;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
