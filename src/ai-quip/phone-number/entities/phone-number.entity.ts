import { ObjectType, Field } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'phone-number' })
export class PhoneNumber extends CBaseEntity {
  @Column({ type: 'varchar', name: 'phone_number' })
  @Field({ description: 'Número de teléfono' })
  @AutoMap()
  phoneNumber: string;

  @Column({ type: 'varchar', nullable: true })
  @Field({
    description:
      'Identifica la intención del número de teléfono. [cliente, oficial, etc]',
  })
  @AutoMap()
  scope?: string;

  @ManyToOne(() => LegalPerson, (legalPerson) => legalPerson.phoneNumbers, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'legal_person_id' })
  @Field(() => LegalPerson)
  @AutoMap()
  legalPerson?: LegalPerson;

  @Column({ type: 'boolean', default: true })
  @AutoMap()
  enabled: boolean;
}
