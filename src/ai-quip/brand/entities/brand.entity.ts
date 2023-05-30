import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, InputType } from '@nestjs/graphql';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { BrandRules } from 'src/config/rules/brand.rules';
import { Entity, Column, OneToMany } from 'typeorm';

@ObjectType()
@Entity({ name: 'brand' })
export class Brand extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: BrandRules.nameUnique,
    length: BrandRules.nameLength,
    nullable: BrandRules.nameNull,
  })
  @Field({
    description: 'Nombre completo de la marca.',
    nullable: BrandRules.nameNull,
  })
  @AutoMap()
  name: string;

  @OneToMany(() => Model, (m) => m.brand, { cascade: true })
  @Field(() => [Model], { description: 'Modelos' })
  @AutoMap()
  models: Model[];
}
