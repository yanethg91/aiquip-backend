import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('ReportFavorite')
@Entity({ name: 'report_favorites' })
export class ReportFavorite {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  filterBy: any;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  groupBy: any;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  default: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  public: boolean;

}
