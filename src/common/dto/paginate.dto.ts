import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

/**
 * Operaciones de filtrado soportadas por el paginador.
 * Debe reflejar exactamente el enum `AllowedOperation` del frontend.
 */
export enum AllowedOperation {
  CONTAINS = 'CONTAINS',
  NOT_CONTAINS = 'NOT_CONTAINS',
  STARTS_WITH = 'STARTS_WITH',
  ENDS_WITH = 'ENDS_WITH',
  EQUALS_IGNORE_CASE = 'EQUALS_IGNORE_CASE',
  EQ = '=',
  NEQ = '<>',
  GT = '>',
  GTE = '>=',
  LT = '<',
  LTE = '<=',
  IN = 'in',
  NOT_IN = 'NOT_IN',
  IS = 'IS',
}

registerEnumType(AllowedOperation, { name: 'AllowedOperation' });

@InputType('SearchFilter')
export class SearchFilter {
  @Field(() => String, { description: 'Campo a filtrar (soporta rutas anidadas: classifier.brand.name)' })
  field: string;

  @Field(() => AllowedOperation)
  operation: AllowedOperation;

  @Field(() => [String], { nullable: true, description: 'Valores del filtro' })
  @IsOptional()
  values: string[] | number[] | Date[] | string | boolean | number;

  @Field(() => String, { nullable: true })
  @IsOptional()
  filterDataBetween?: string;
}

@InputType('Sorting')
export class Sorting {
  @Field(() => String)
  selector: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  desc?: boolean;
}

@InputType('Select')
export class Select {
  @Field(() => String, { description: 'Ruta alias.campo' })
  key: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  alias?: string;
}

@InputType('FilterOperation')
export class FilterOperation {
  @Field(() => FilterOperation, { nullable: true })
  @IsOptional()
  leftOperation?: FilterOperation;

  @Field(() => FilterOperation, { nullable: true })
  @IsOptional()
  rightOperation?: FilterOperation;

  @Field(() => String, { nullable: true, description: 'and | or' })
  @IsOptional()
  operationUnion?: 'and' | 'or';

  @Field(() => SearchFilter, { nullable: true })
  @IsOptional()
  leftFilter?: SearchFilter;

  @Field(() => SearchFilter, { nullable: true })
  @IsOptional()
  rightFilter?: SearchFilter;
}

/**
 * DTO de paginación transversal esperado por el frontend (ai-mat-data-table).
 */
@InputType('PaginateDTO')
export class PaginateDTO {
  @Field(() => Int, { nullable: true })
  @IsOptional()
  skip?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  take?: number;

  @Field(() => [SearchFilter], { nullable: true })
  @IsOptional()
  searchFields?: SearchFilter[];

  @Field(() => [SearchFilter], { nullable: true })
  @IsOptional()
  orSearchFields?: SearchFilter[];

  @Field(() => Sorting, { nullable: true })
  @IsOptional()
  sortField?: Sorting;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  distinctOn?: string[];

  @Field(() => [Select], { nullable: true })
  @IsOptional()
  select?: Select[];

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  reports?: boolean;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  datasetId?: number;

  @Field(() => FilterOperation, { nullable: true })
  @IsOptional()
  filterOperation?: FilterOperation;
}
