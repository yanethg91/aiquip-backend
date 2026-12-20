import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/**
 * Usuario del sistema (RF-INF-16): gestión de usuarios, roles y autenticación
 * con los once roles definidos y visibilidad por nivel.
 */
@ObjectType('User')
@Entity({ name: 'users' })
@Index(['username'], { unique: true })
export class User {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text')
  @Field(() => String)
  username: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  email: string;

  @Column('text')
  password: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  fullName: string;

  /** Rol principal: EQUIPERO, PLANIFICADOR_MTP, JEFE_TALLER, APROBADOR_EMPRESA, APROBADOR_GRUPO, APROBADOR_MICONS, ANALISTA, OPERADOR, CHOFER, ABASTECIMIENTO, ADMIN */
  @Column('simple-enum', {
    enum: [
      'EQUIPERO',
      'PLANIFICADOR_MTP',
      'JEFE_TALLER',
      'APROBADOR_EMPRESA',
      'APROBADOR_GRUPO',
      'APROBADOR_MICONS',
      'ANALISTA',
      'OPERADOR',
      'CHOFER',
      'ABASTECIMIENTO',
      'ADMIN',
    ],
    default: 'OPERADOR',
  })
  @Field(() => String, { nullable: true })
  role: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  legalPersonId: string;

  @Column('boolean', { default: true })
  @Field(() => Boolean, { nullable: true })
  isActive: boolean;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  createdAt: Date;
}

@ObjectType('LoginResult')
export class LoginResult {
  @Field(() => String)
  token: string;

  @Field(() => User, { nullable: true })
  user?: User;
}
