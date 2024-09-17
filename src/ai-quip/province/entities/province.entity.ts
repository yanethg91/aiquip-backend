import { CBaseEntity, StringToNumberValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';
import { Country } from 'src/ai-quip/country/entities/country.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { ProvinceRules } from 'src/config/rules/province.rules';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Municipality } from '../../municipality/entities/municipality.entity';
import { Validate } from '@nestjs/class-validator';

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

  @Column({
    type: 'varchar',
    unique: ProvinceRules.initialsUnique,
    nullable: ProvinceRules.initialsNull,
    length: ProvinceRules.initialsLength,
  })
  @Field({
    description: 'Iniciales de la provincia. Palabra de 3 letras mayúsculas.',
    nullable: ProvinceRules.initialsNull,
  })
  @IsString()
  @MaxLength(ProvinceRules.initialsLength)
  @AutoMap()
  initials?: string;

  @Column({
    type: 'varchar',
    unique: ProvinceRules.codeUnique,
    length: ProvinceRules.codeLength,
    nullable: ProvinceRules.codeNull,
  })
  @Index()
  @Field({
    description: 'Código identificativo de la provincia',
    nullable: ProvinceRules.codeNull,
  })
  @AutoMap()
  @MaxLength(ProvinceRules.codeLength)
  @Validate(StringToNumberValidator)
  code: string;

  @Column({ type: 'int', name: 'migration_id', unique: true, nullable: true })
  @Index()
  migrationId: number;

  @ManyToOne(() => Country, (c) => c.province, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'country_id' })
  // Aquí tuviste error en el Field y en el country
  @Field(() => Country, { description: 'País', nullable: true })
  @AutoMap()
  country: Country;

  @OneToMany(() => Equipment, (e) => e.province, { cascade: true })
  @Field(() => [Equipment], { nullable: true })
  @AutoMap()
  equipment?: Equipment[];

  @OneToMany(() => Municipality, (m) => m.province, { cascade: true })
  @Field(() => [Municipality], { description: 'Municipios' })
  municipalities: Municipality[];
}
