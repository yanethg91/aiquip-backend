import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm';
import { IsDate, Length } from '@nestjs/class-validator';
import { Province } from '../../province/entities/province.entity';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

@ObjectType()
@Entity({ name: 'municipality' })
export class Municipality extends CBaseEntity {
  @Column({ type: 'varchar', nullable: true, length: 4 })
  @Length(4, 4)
  @Index()
  @Field({
    description: 'Código identificativo del municipio.',
    nullable: true,
  })
  code?: string;

  @Column({ type: 'varchar', nullable: true })
  @Field({ description: 'Iniciales del municipio.', nullable: true })
  initials?: string;

  @Column({ type: 'varchar' })
  @Field({ description: 'Nombre completo del municipio.' })
  name: string;

  @ManyToOne(() => Province, (p) => p.municipalities, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'province_id' })
  @Field(() => Province, { description: 'Provincia', nullable: true })
  province?: Province;

  @Column({ type: 'varchar', name: 'province_id' })
  provinceId: string;

  @OneToMany(() => LegalPerson, (l) => l.municipality, { cascade: true })
  @Field((type) => [LegalPerson], { description: 'Personas jurídicas.' })
  legalPeople?: LegalPerson[];

  @Column({ type: 'int', name: 'migration_id', unique: true, nullable: true })
  @Index()
  migrationId: number;

  @CreateDateColumn({ name: 'created_at' })
  @IsDate()
  @Field({ description: 'Fecha de creación en el sistema.' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  @IsDate()
  @Field({ description: 'Fecha de la última actualización en el sistema.' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'detete_at' })
  @IsDate()
  deletedAt: Date;

  @VersionColumn({ default: 1 })
  version: number;
}
