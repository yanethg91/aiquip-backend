import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { FuelType } from '../../nomenclators/fuel-type/fuel-type.entity';

@ObjectType('Fuel')
@Entity({ name: 'fuels' })
export class Fuel {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  description: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  octaneRating: string;

  @ManyToOne(() => FuelType, { nullable: true })
  @JoinColumn({ name: 'fuelTypeId' })
  @Field(() => FuelType, { nullable: true })
  fuelType: FuelType;

}
