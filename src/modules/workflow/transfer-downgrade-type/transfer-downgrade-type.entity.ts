import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('TransferDowngradeType')
@Entity({ name: 'transfer_downgrade_types' })
export class TransferDowngradeType {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  typeId: number;
}
