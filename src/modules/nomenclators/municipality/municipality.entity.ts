import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Province } from '../../nomenclators/province/province.entity';

@ObjectType('Municipality')
@Entity({ name: 'municipalities' })
export class Municipality {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @ManyToOne(() => Province, { nullable: true })
  @JoinColumn({ name: 'provinceId' })
  @Field(() => Province, { nullable: true })
  province: Province;

}
