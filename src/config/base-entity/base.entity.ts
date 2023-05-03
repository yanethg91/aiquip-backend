import { Field, ObjectType } from '@nestjs/graphql';
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm';
import { AutoMap } from '@automapper/classes';

@ObjectType()
export abstract class CBaseEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  @Index()
  @Field(() => String, { description: 'id column' })
  @AutoMap()
  id: string;

  @Field({
    description: 'Entity Creation',
    name: 'created_at',
    nullable: false,
  })
  @CreateDateColumn({ type: 'timestamp', nullable: false, name: 'created_at' })
  createdAt: Date;

  @Field({
    description: 'Entity Update',
    nullable: false,
    name: 'updated_at',
  })
  @UpdateDateColumn({ type: 'timestamp', nullable: false, name: 'updated_at' })
  updatedAt: Date;

  @Field({
    name: 'deleted_at',
    description: 'Entity Delete',
  })
  @DeleteDateColumn({ type: 'timestamp', nullable: false, name: 'deleted_at' })
  deletedAt: Date;

  @VersionColumn({ default: 1 })
  @Field()
  version: number;

  @Field({
    description: 'Entity Mutable',
    name: 'is_mutable',
    nullable: false,
  })
  @Column({
    type: 'boolean',
    name: 'is_mutable',
    default: true,
  })
  isMutable: Date;
}
