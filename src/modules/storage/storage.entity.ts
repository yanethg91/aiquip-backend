import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType('StoredFile')
@Entity({ name: 'stored_files' })
export class StoredFile {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text')
  @Field(() => String)
  fileName: string;

  @Column('text')
  @Field(() => String)
  bucket: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  mimeType: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  size: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  createdAt: Date;
}
