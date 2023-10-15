import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Model } from 'src/ai-quip/model/entities/model.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { BrandRules } from 'src/config/rules/brand.rules';
import { Column, Entity, OneToMany } from 'typeorm';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';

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

  @OneToMany(() => EquipmentClassifier, (e) => e.brand, { cascade: true })
  @Field(() => [EquipmentClassifier], {
    description: 'Clasificador de Equipos',
  })
  @AutoMap()
  classifier: EquipmentClassifier[];
}
