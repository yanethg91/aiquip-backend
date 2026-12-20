import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType('StructureParentLink')
export class StructureParentLink {
  @Field(() => ID, { nullable: true })
  id?: string;
}

@ObjectType('StructureLink')
export class StructureLink {
  @Field(() => StructureParentLink, { nullable: true })
  parent?: StructureParentLink;
}
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Municipality } from '../nomenclators/municipality/municipality.entity';
import { LegalPersonRegistry } from '../nomenclators/legal-person-registry/legal-person-registry.entity';

@ObjectType('LegalPerson')
@Entity({ name: 'legal_persons' })
export class LegalPerson {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  registryCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  initials: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  address: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  titular: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  nitCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  parentId: string;

  @ManyToOne(() => Municipality, { nullable: true })
  @JoinColumn({ name: 'municipalityId' })
  @Field(() => Municipality, { nullable: true })
  municipality: Municipality;

  @ManyToOne(() => LegalPersonRegistry, { nullable: true })
  @JoinColumn({ name: 'registryId' })
  @Field(() => LegalPersonRegistry, { nullable: true })
  registry: LegalPersonRegistry;

  @Field(() => StructureLink, { nullable: true })
  structure?: StructureLink;
}

@ObjectType('LegalPersonWithEquipmentCount')
export class LegalPersonWithEquipmentCount {
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => Number, { nullable: true })
  equipmentCount?: number;

  @Field(() => String, { nullable: true })
  parentName?: string;
}
