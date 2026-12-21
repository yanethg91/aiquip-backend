/** Salida genérica de paginación (contrato TypeScript residual).
 *  Las salidas GraphQL reales son los concretos XxxDtoPaginateOutDto. */
export class PaginateOutDto<T> {
  count: number;
  items: T[];

  constructor(items: T[], count: number, page = 1, limit = 10) {
    this.items = items;
    this.count = count;
  }
}
