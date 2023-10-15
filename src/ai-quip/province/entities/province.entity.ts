import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { ProvinceRules } from 'src/config/rules/province.rules';
import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';

@ObjectType()
@Entity({ name: 'province' })
export class Province extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: ProvinceRules.nameUnique,
    length: ProvinceRules.nameLength,
    nullable: ProvinceRules.nameNull,
  })
  @Field({
    description: 'Nombre completo de la provincia.',
    nullable: ProvinceRules.nameNull,
  })
  @AutoMap()
  @IsString()
  @MaxLength(ProvinceRules.nameLength)
  name: string;

  @ManyToOne(() => Country, (c) => c.provinces, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'country_id' })
  // Aquí tuviste error en el Field y en el country
  @Field(() => Country, { description: 'País', nullable: false })
  @AutoMap()
  country: Country;

  // @OneToMany(() => Equipment, (e) => e.province, { cascade: true })
  // @Field(() => [Equipment], { nullable: true })
  // @AutoMap()
  // classifier?: Equipment[];
}
