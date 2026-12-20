import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'salary_group' })
export class SalaryGroup extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único del grupo salarial', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre del grupo salarial', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'int', nullable: false })
  @Field(() => Number, {
    description: 'Nivel jerárquico (1=básico)',
    nullable: false,
  })
  @AutoMap()
  level: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
