import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Column, Entity } from 'typeorm';
import { PersonPositionRules } from '../../../config/rules/person-position.rules';

@ObjectType()
@Entity({ name: 'personposition' })
export class PersonPosition extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: PersonPositionRules.nameUnique,
    length: PersonPositionRules.nameLength,
    nullable: PersonPositionRules.nameNull,
  })
  @Field({
    description: 'Nombre completo de la persona.',
    nullable: PersonPositionRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    length: PersonPositionRules.positionLength,
    unique: PersonPositionRules.positionUnique,
    nullable: PersonPositionRules.positionNull,
  })
  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: PersonPositionRules.positionNull,
  })
  @AutoMap()
  position: string;

  @OneToMany(() => Model, (m) => m.brand, { cascade: true })
  @Field(() => [Model], { description: 'Modelos' })
  @AutoMap()
  models: Model[];
}
