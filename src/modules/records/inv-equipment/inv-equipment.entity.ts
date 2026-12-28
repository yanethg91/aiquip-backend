import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('InvEquipment')
@Entity({ name: 'inv_equipments' })
export class InvEquipment {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  sigla: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  inventoryNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  uaNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  serialNumber: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  motorSerial: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  chassisNumber: string;

  /** RF-INV-07: número del dispositivo GPS instalado en el equipo (nullable). */
  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  gpsNumber: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

}
