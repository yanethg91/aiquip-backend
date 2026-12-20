import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_form_126_254' })
export class Form126_254 extends CBaseEntity {
  @Column({ type: 'integer', name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: number;

  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'jsonb', name: 'indicators_1_to_33', nullable: true })
  @Field({
    description: '33 indicadores del formulario 126-254',
    nullable: true,
  })
  @AutoMap()
  indicators1To33?: any;
}
