import { Field, Int, ArgsType, InputType } from '@nestjs/graphql';

import { SearchFilter, Sorting } from '@ai-package/nest-common';

@ArgsType()
export class PaginateArgs {
  @Field(() => Int, {
    description: 'Cantidad de páginas a saltar (0 por defecto).',
    nullable: true,
  })
  skip: number;

  @Field(() => Int, {
    description:
      'Cantidad de elementos a obtener de la página seleccionada (10 por defecto).',
    nullable: true,
  })
  take: number;

  @Field(() => [SearchFilter], {
    description: 'Listado de campos filtrados',
    nullable: true,
  })
  searchFields: SearchFilter[];

  @Field(() => Sorting, {
    description: 'Campo por el cual ordenar',
    nullable: true,
  })
  sortField?: Sorting;

  @Field(() => Int, {
    description: 'Página (1-based, para los módulos MTP/SITALL)',
    nullable: true,
  })
  page?: number;

  @Field(() => Int, {
    description: 'Registros por página (para los módulos MTP/SITALL)',
    nullable: true,
  })
  limit?: number;

  @Field(() => [Sorting], {
    description: 'Campos para ordenar',
    nullable: true,
  })
  sortFields?: Sorting[];

  @Field(() => Boolean, {
    description: 'Ignora el límite máximo de 100 elementos.',
    nullable: true,
    deprecationReason:
      'Sobrecarga la red una cantidad importante de datos que el cliente no necesita',
  })
  reports?: boolean;

  @Field(() => Boolean, { nullable: true })
  withDelete?: boolean;
}

/** Versión @InputType de los mismos argumentos, para DTOs que la extienden
 *  (PaginationBalanceC3901Dto, PaginationMtp12Dto, etc.). */
@InputType({ isAbstract: true })
export class PaginateInput {
  @Field(() => Int, { nullable: true, defaultValue: 0 })
  skip?: number;

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  take?: number;

  @Field(() => [SearchFilter], { nullable: true })
  searchFields?: SearchFilter[];

  @Field(() => Sorting, { nullable: true })
  sortField?: Sorting;

  @Field(() => Int, { nullable: true, defaultValue: 1 })
  page?: number;

  @Field(() => Int, { nullable: true, defaultValue: 10 })
  limit?: number;

  @Field(() => [Sorting], { nullable: true })
  sortFields?: Sorting[];

  @Field(() => Boolean, { nullable: true })
  reports?: boolean;

  @Field(() => Boolean, { nullable: true })
  withDelete?: boolean;
}
