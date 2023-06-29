import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { DowngradeComponentRules } from 'src/config/rules/downgrade-component.rules';
import { Entity, Column } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment_type' })
export class DowngradeComponent extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: DowngradeComponentRules.nameUnique,
    length: DowngradeComponentRules.nameLength,
    nullable: DowngradeComponentRules.nameNull,
  })
  @Field({
    description: 'Nombre completo del componente de baja.',
    nullable: DowngradeComponentRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: DowngradeComponentRules.descriptUnique,
    length: DowngradeComponentRules.descriptLength,
    nullable: DowngradeComponentRules.descriptNull,
  })
  @Field({
    description: 'Descripcion del componente de baja.',
    nullable: DowngradeComponentRules.descriptNull,
  })
  @AutoMap()
  descript: string;
}
