import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { DowngradeComponentStateRules } from 'src/config/rules/downgrade-component-state.rules';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'downgrade_state' })
export class DowngradeComponentState extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: DowngradeComponentStateRules.nameUnique,
    length: DowngradeComponentStateRules.nameLength,
    nullable: DowngradeComponentStateRules.nameNull,
  })
  @Field({
    description: 'Nombre completo del estado del componente de baja.',
    nullable: DowngradeComponentStateRules.nameNull,
  })
  @AutoMap()
  name: string;
}
