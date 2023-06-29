import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { DowngradeComponentStateRules } from 'src/config/rules/downgrade-component-state.rules';
import { Entity, Column } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment_type' })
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
