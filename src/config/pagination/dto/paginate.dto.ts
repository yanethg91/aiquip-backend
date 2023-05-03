import { IsNumber, IsOptional } from '@nestjs/class-validator';
import { Field, InputType, Int } from '@nestjs/graphql';
import { SearchFilter } from './search-filter.dto';
import { Sorting } from './sorting.dto';
import { ISelect } from '../intefaces/select.inteface';
import { ParentFilter } from './parent.dto';
import { FilterOperation } from './filter-operation';

@InputType()
export class PaginateDTO {
  /**
   * Amount of elements to skip
   */
  @Field(() => Int, {
    description: 'Cantidad de páginas a saltar (0 por defecto).',
    nullable: true,
    defaultValue: 0,
  })
  @IsNumber()
  skip?: number;

  /**
   * Amount of elements to take
   */
  @Field(() => Int, {
    description:
      'Cantidad de elementos a obtener de la página seleccionada (10 por defecto).',
    nullable: true,
    defaultValue: 10,
  })
  @IsNumber()
  take?: number;

  /**
   * Search AND filters
   */
  @Field(() => [SearchFilter], {
    description: 'Campos válidos para filtrar por AND',
    nullable: true,
  })
  searchFields?: SearchFilter[];

  /**
   * Search OR filters
   */
  @Field(() => [SearchFilter], {
    description: 'Campos válidos para filtrar por OR',
    nullable: true,
  })
  orSearchFields?: SearchFilter[];

  /**
   * Campo a ordenar
   */
  @Field(() => Sorting, { description: 'Campo para ordenar', nullable: true })
  sortField?: Sorting;

  @Field(() => [ISelect], { nullable: true })
  select?: ISelect[];

  /**
   * Distinct ON
   */
  @Field(() => [String], {
    nullable: true,
  })
  distinctOn?: string[];

  /**
   * Root Node
   */
  @Field(() => ParentFilter, {
    nullable: true,
  })
  parent?: ParentFilter;

  @Field(() => Boolean, { nullable: true })
  reports?: boolean;

  /**
   * Dataset id of the schema to connect
   */
  @Field(() => Int, {
    description: 'Id del juego de datos seleccionado',
    nullable: true,
  })
  @IsNumber()
  @IsOptional()
  datasetId?: number;

  @Field(() => Boolean, {
    nullable: true,
  })
  withDelete?: boolean;

  @Field(() => [Sorting], {
    description: 'Campos para ordenar',
    nullable: true,
  })
  sortFields?: Sorting[];

  @Field(() => FilterOperation, {
    description: 'Campos para Filtar',
    nullable: true,
  })
  filterOperation?: FilterOperation;
}
