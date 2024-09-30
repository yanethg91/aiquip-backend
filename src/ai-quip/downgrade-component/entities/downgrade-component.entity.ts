import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';
import { DowngradeComponentRules } from '../../../config/rules/downgrade-component.rules';

@ObjectType()
@Entity({ name: 'downgrade' })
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
    unique: DowngradeComponentRules.descriptionUnique,
    length: DowngradeComponentRules.descriptionLength,
    nullable: DowngradeComponentRules.descriptionNull,
  })
  @Field({
    description: 'Descripcion del componente de baja.',
    nullable: DowngradeComponentRules.descriptionNull,
  })
  @AutoMap()
  description: string;
}
