import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OperationRules } from '../../../config/rules/operation.rules';

@ObjectType()
@Entity({
  name: 'operation',
})
export class Operation extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: OperationRules.nameUnique,
    nullable: OperationRules.nameNull,
    length: OperationRules.nameLength,
    default: '-',
  })
  @Field({
    description: 'Nombre completo de la Operación',
  })
  @AutoMap()
  name: string;
}
