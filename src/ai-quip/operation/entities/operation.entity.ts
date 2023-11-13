import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IsNotEmpty, IsString } from 'class-validator';

@ObjectType()
@Entity({ name: 'operation' })
export class Operation {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column()
  @IsNotEmpty()
  @IsString()
  @Field(() => String)
  name: string;
}
