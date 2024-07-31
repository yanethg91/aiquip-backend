import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IsNotEmpty, IsString } from 'class-validator';
import { CBaseEntity } from '@ai-package/nest-common';
import { OperationRules } from 'src/config/rules/operation.rules';
import { AutoMap } from '@automapper/classes';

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
