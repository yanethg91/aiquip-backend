import { ObjectType, Field } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { IsEmail } from '@nestjs/class-validator';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { IsBoolean } from 'class-validator';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'email' })
export class Email extends CBaseEntity {
  @Column({ type: 'varchar', unique: true })
  @IsEmail()
  @Field({ description: 'Correo' })
  @AutoMap()
  email: string;

  @Column({ type: 'varchar', nullable: true, default: '' })
  @Field({
    description: 'Identifica la intención del correo. [cliente, oficial, etc]',
  })
  @AutoMap()
  scope?: string;

  @ManyToOne(() => LegalPerson, (legalPerson) => legalPerson.emails, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'legal_person_id' })
  @Field(() => LegalPerson, { nullable: false })
  @AutoMap()
  legalPerson: LegalPerson;

  @Column({ type: 'boolean', default: true })
  @IsBoolean()
  @AutoMap()
  enabled: boolean;
}
