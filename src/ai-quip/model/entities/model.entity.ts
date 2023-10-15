import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Brand } from 'src/ai-quip/brand/entities/brand.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { ModelRules } from 'src/config/rules/model.rules';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';

@ObjectType()
@Entity({ name: 'model' })
export class Model extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: ModelRules.nameUnique,
    length: ModelRules.nameLength,
    nullable: ModelRules.nameNull,
  })
  @Field({
    description: 'Nombre completo del modelo.',
    nullable: ModelRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: ModelRules.codeUnique,
    length: ModelRules.codeLength,
    nullable: ModelRules.codeNull,
  })
  @Field({
    description: 'Código del modelo.',
    nullable: ModelRules.codeNull,
  })
  @AutoMap()
  code: string;

  @ManyToOne(() => Brand, (b) => b.models, {
    onDelete: 'CASCADE',
    nullable: ModelRules.brandNull,
  })
  @JoinColumn({ name: 'brand_id' })
  @Field(() => Brand, { description: 'Marca', nullable: ModelRules.brandNull })
  @AutoMap()
  brand: Brand;

  @OneToMany(() => EquipmentClassifier, (e) => e.model, { cascade: true })
  @Field(() => [EquipmentClassifier], {
    description: 'Clasificador de Equipos',
  })
  @AutoMap()
  classifier: EquipmentClassifier[];
}
