import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { IsString, MaxLength } from 'class-validator';
import { Country } from '../../../ai-quip/country/entities/country.entity';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { ProvinceRules } from '../../../config/rules/province.rules';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Municipality } from '../../municipality/entities/municipality.entity';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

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

  //RequestsForTransfersDowngrades
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (requestsForTransfersDowngrades) => requestsForTransfersDowngrades.province,
  )
  @JoinColumn({ name: 'requestsForTransfersDowngrades' })
  @Field(() => RequestsForTransfersDowngrades, {
    description: 'Relación de ubicación.',
    nullable: false,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
