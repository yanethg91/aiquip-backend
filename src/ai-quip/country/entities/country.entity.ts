import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';
import { Column, Entity, OneToMany } from 'typeorm';
import { EquipmentClassifier } from '../../equipment-classifier/entities/equipment-classifier.entity';
import { Province } from '../../province/entities/province.entity';
import { CountryRules } from '../../../config/rules/country.rules';

@ObjectType()
@Entity({ name: 'country' })
export class Country extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: CountryRules.nameUnique,
    length: CountryRules.nameLength,
    nullable: CountryRules.nameNull,
  })
  @Field({ description: 'Nombre completo de país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  name: string;

  @Column({
    type: 'varchar',
    unique: CountryRules.codeUnique,
    length: CountryRules.codeLength,
    nullable: CountryRules.codeNull,
  })
  @Field({ description: 'Codigo del país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  code: string;

  @Column({
    type: 'varchar',
    unique: CountryRules.codeUnique,
    length: CountryRules.codeLength,
    nullable: CountryRules.codeNull,
  })
  @Field({ description: 'Codigo iso del país.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  codeIsoAlpha3: string;

  @OneToMany(() => Province, (p) => p.country, { cascade: true })
  @Field(() => [Province], { nullable: true })
  @AutoMap()
  province?: Province[];

  @OneToMany(() => EquipmentClassifier, (e) => e.country, { cascade: true })
  @Field(() => [EquipmentClassifier], { nullable: true })
  @AutoMap()
  classifier?: EquipmentClassifier[];
}
