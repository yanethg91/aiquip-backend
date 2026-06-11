import { CBaseEntity, NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from '@nestjs/class-validator';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  Unique,
} from 'typeorm';
import { LegalPersonRegistry } from '../../legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from '../../legal-person-type/entities/legal-person-type.entity';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { Structure } from '../../structure/entities/structure.entity';
import { PhoneNumber } from '../../phone-number/entities/phone-number.entity';
import { Email } from '../../email/entities/email.entity';
import { Municipality } from '../../municipality/entities/municipality.entity';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { WorkflowStatusTransition } from '../../workflow-status-transition/entities/workflow-status-transition.entity';
import { RequestsForTechnicalDowngrades } from '../../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { PersonPosition } from '../../person-position/entities/person-position.entity';
import { RegistryC32 } from '../../equipment-exploitation/registry-c32/entities/registry-c32.entity';

@ObjectType()
@Entity({ name: 'legal_person' })
@Unique(['registryCode'])
export class LegalPerson extends CBaseEntity {
  /** Base fields */
  @Column({ type: 'varchar', name: 'registry_code', nullable: true })
  @Field({
    description:
      'Código de la persona jurídica. Depende del tipo de registro al cual pertenezca.',
    nullable: true,
  })
  @AutoMap()
  registryCode: string;

  @Column({ type: 'varchar', default: '-', nullable: false })
  @Index()
  @Field({
    description:
      'Iniciales de la persona jurídica. Ej. [ MINCONS, AICROS, etc ]',
    nullable: false,
  })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  initials: string;

  @Column({ type: 'varchar' })
  @Field({ description: 'Nombre completo de la persona jurídica.' })
  @AutoMap()
  @IsNotEmpty()
  @Validate(NotNumberStringValidator)
  name: string;

  @Column({ type: 'varchar', default: '-' })
  @Field({ description: 'Dirección donde está establecida.', nullable: true })
  @AutoMap()
  address?: string;

  @Column({ type: 'varchar', default: '-' })
  @Field({ description: 'Persona titular.', nullable: true })
  @AutoMap()
  titular?: string;

  /** FK */

  @ManyToOne(() => LegalPersonRegistry, (l) => l.legalPeople, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'legal_person_registry_id' })
  @Field(() => LegalPersonRegistry, {
    description: 'Registro Público al cual pertenece.',
  })
  @AutoMap()
  legalPersonRegistry: LegalPersonRegistry;

  @ManyToOne(() => LegalPersonType, (l) => l.legalPeople, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'legal_person_type_id' })
  @Field(() => LegalPersonType, {
    description: 'Tipo de personas jurídicas. [OACE, OSDE, UEB, etc].',
  })
  @AutoMap()
  legalPersonType: LegalPersonType;

  @OneToMany(() => Equipment, (e) => e.legalPerson, { cascade: true })
  @Field(() => [Equipment], { nullable: true })
  equipments: Equipment[];

  @OneToOne(() => Structure, (s) => s.legalPerson)
  @Field(() => Structure, {
    description: 'Estructura organizativa a la cual pertenece.',
    nullable: true,
  })
  structure?: Structure;

  @OneToMany(() => PhoneNumber, (m) => m.legalPerson, {
    cascade: true,
    nullable: true,
  })
  @Field(() => [PhoneNumber], { description: 'Teléfonos.' })
  phoneNumbers?: PhoneNumber[];

  @OneToMany(() => Email, (m) => m.legalPerson, {
    cascade: true,
    nullable: true,
  })
  @Field(() => [Email], { description: 'Correos.' })
  emails?: Email[];

  @Column({ type: 'int', name: 'migration_id', nullable: true })
  @Index()
  @Field((type) => Int)
  migrationId: number;

  @ManyToOne(() => Municipality, (m) => m.legalPeople, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'municipality_id' })
  @Field(() => Municipality, {
    description: 'Municipio de residencia.',
    nullable: true,
  })
  municipality?: Municipality;

  @Field(() => Int)
  equipmentCount?: number; // Campo adicional para la cantidad de Equipment

  @Field(() => String)
  parentName?: string; // Campo adicional para obtener el padre

  //TransferRequestsIssued
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (transferRequestsIssued) => transferRequestsIssued.receivingLegalPerson,
  )
  @JoinColumn({ name: 'transferRequestsIssued' })
  @Field(() => RequestsForTransfersDowngrades, {
    description: 'Relación de envío.',
    nullable: false,
  })
  @AutoMap()
  transferRequestsIssued: RequestsForTransfersDowngrades[];

  @OneToMany(
    () => RequestsForTechnicalDowngrades,
    (technicalRequestsIssued: RequestsForTechnicalDowngrades) =>
      technicalRequestsIssued.issuingLegalPerson,
  )
  @JoinColumn({ name: 'technicalRequestsIssued' })
  @Field(() => [RequestsForTechnicalDowngrades], {
    description: 'Relación con bajas téc',
    nullable: true,
  })
  @AutoMap()
  technicalRequestsIssued: RequestsForTechnicalDowngrades[];

  //TransferRequestsReceived
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (transferRequestsReceived) => transferRequestsReceived.receivingLegalPerson,
  )
  @JoinColumn({ name: 'transferRequestsReceived' })
  @Field(() => RequestsForTransfersDowngrades, {
    description: 'Relación de recepción.',
    nullable: false,
  })
  @AutoMap()
  transferRequestsReceived: RequestsForTransfersDowngrades[];

  @ManyToMany(
    () => WorkflowStatusTransition,
    (trans: WorkflowStatusTransition) => trans.legalPersons,
  )
  @Field(() => [WorkflowStatusTransition], { nullable: true })
  workflowStatusTransitions?: WorkflowStatusTransition[];

  @OneToMany(
    () => PersonPosition,
    (personPos: PersonPosition) => personPos.legalPerson,
  )
  @Field(() => [PersonPosition], { nullable: true })
  personPositions?: PersonPosition[];

  @OneToMany(() => RegistryC32, (r: RegistryC32) => r.legalPerson)
  @Field(() => [RegistryC32], { nullable: true })
  @AutoMap()
  registriesC32: RegistryC32[];
}
