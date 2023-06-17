import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '../../../config/base-entity/base.entity';
import { Province } from '../../province/entities/province.entity';
import { Column, Entity, Index, OneToMany, Unique } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString, IsNumber } from '@nestjs/class-validator';
import { CountryRules } from '../../../config/rules/country.rules';

@ObjectType()
@Entity({ name: 'machinarytype' })
export class MachinaryType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: CountryRules.nombreUnique,
    name: 'nombre',
    nullable: CountryRules.nombreNull,
    length: CountryRules.nombreLength,
  })
  @Index()
  @Field({
    description: 'Nombre completo del tipo de maquinaria',
  })
  @AutoMap()
  name: string;
}
