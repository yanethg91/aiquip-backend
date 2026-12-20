import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';

@ObjectType('PersonRefOutput')
export class PersonRefOutput {
  @Field(() => ID, { nullable: true })
  id?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  position?: string;
}
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from '../../equipment/equipment.entity';
import { RequestForDowngradeState } from '../../workflow/request-downgrade-state/request-downgrade-state.entity';
import { TechLowType } from '../../workflow/tech-low-type/tech-low-type.entity';

/**
 * Solicitud de baja técnica (RF-INV-14).
 * Flujo de estados: Solicitada → Aprobada/Denegada Empresa → Aprobada/Denegada Grupo,
 * según el nivel del solicitante (Manual de bajas, SICONS).
 */
@ObjectType('TechnicalDowngradeRequest')
@Entity({ name: 'technical_downgrade_requests' })
export class TechnicalDowngradeRequest {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  requestDate: Date;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  approvalDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  techParams: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  otherBasicParams: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  attBasicParams: any;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  madeByName: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  madeByPosition: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  approvedByName: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  approvedByPosition: string;

  @Field(() => PersonRefOutput, { nullable: true })
  get madeBy(): PersonRefOutput | null {
    return this.madeByName ? { id: null, name: this.madeByName, position: this.madeByPosition } : null;
  }

  @Field(() => PersonRefOutput, { nullable: true })
  get approvedBy(): PersonRefOutput | null {
    return this.approvedByName ? { id: null, name: this.approvedByName, position: this.approvedByPosition } : null;
  }

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  repairsNumber: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  updatedDate: Date;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  stoppageDate: Date;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  estimatedRepairCost: number;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  techEvaluation: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  economicEvaluation: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  commissionConclusions: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  destination: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  commissionPresident: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  commissionPresidentDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  generalDirector: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  generalDirectorDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  economicDirector: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  economicDirectorDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  equipmentDirector: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  equipmentDirectorDate: Date;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reparationEntityDirector: string;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  reparationEntityDirectorDate: Date;

  @ManyToOne(() => RequestForDowngradeState, { nullable: true })
  @JoinColumn({ name: 'stateId' })
  @Field(() => RequestForDowngradeState, { nullable: true })
  state: RequestForDowngradeState;

  @ManyToOne(() => Equipment, { nullable: true })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: Equipment;

  @ManyToOne(() => TechLowType, { nullable: true })
  @JoinColumn({ name: 'techLowTypeId' })
  @Field(() => TechLowType, { nullable: true })
  techLowType: TechLowType;
}

@InputType()
export class CreateTechnicalDowngradeInput {
  @Field(() => String, { nullable: true })
  requestDate?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => GraphQLJSON, { nullable: true })
  techParams?: any;

  @Field(() => GraphQLJSON, { nullable: true })
  otherBasicParams?: any;

  @Field(() => GraphQLJSON, { nullable: true })
  attBasicParams?: any;

  @Field(() => Number, { nullable: true })
  repairsNumber?: number;

  @Field(() => String, { nullable: true })
  stoppageDate?: string;

  @Field(() => Number, { nullable: true })
  estimatedRepairCost?: number;

  @Field(() => String, { nullable: true })
  techEvaluation?: string;

  @Field(() => String, { nullable: true })
  economicEvaluation?: string;

  @Field(() => String, { nullable: true })
  commissionConclusions?: string;

  @Field(() => String, { nullable: true })
  destination?: string;

  @Field(() => String, { nullable: true })
  equipmentId?: string;

  @Field(() => String, { nullable: true })
  techLowTypeId?: string;
}

@InputType()
export class ApproveTechnicalDowngradesInput {
  @Field(() => [String])
  ids: string[];

  /** Datos de sesión del aprobador (contrato actual del frontend). */
  @Field(() => GraphQLJSON, { nullable: true })
  securityUserData?: any;
}

@InputType()
export class DenyTechnicalDowngradesInput extends ApproveTechnicalDowngradesInput {}
