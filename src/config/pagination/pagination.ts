import { SelectQueryBuilder, getConnection } from 'typeorm';
import { SearchFilter } from './dto/search-filter.dto';
import { Sorting } from './dto/sorting.dto';
import { ISelect } from './intefaces/select.inteface';
import { IWhere } from './intefaces/where.inteface';
import { ParentFilter } from './dto/parent.dto';
import { FilterOperation } from './dto/filter-operation';

export class Pagination {
  /**
   * @author: Daniel Alvarez Goenaga
   * @description: Tiene la responsibilidad de realizar búsqueda habilitando la paginación, orden y filtrado.
   * @contributors: lmperez
   * @param searchFilters Filters using AND operator
   * @param skip
   * @param take
   * @param sortBy
   * @param sqb
   * @param searchFiltersOr Filters using OR operator
   * @param select InnerJoin selectors
   * @param reports true for requesto more than 100 items in a round trip.
   * @param distinctOn
   * @param parent
   * @param withDeleted
   * @param sortBys
   * @param filterOperation
   */
  static async paginate<EntityModel>(
    skip = 0,
    take = 10,
    searchFilters: SearchFilter[] | null = [],
    sortBy: Sorting | null,
    sqb: SelectQueryBuilder<EntityModel>,
    searchFiltersOr: SearchFilter[] | null = [],
    select: ISelect[] = [],
    reports = true,
    distinctOn: string[] | null = [],
    parent: ParentFilter | null = null,
    withDeleted = false,
    sortBys: Sorting[] | null = [],
    filterOperation: FilterOperation = null,
  ): Promise<{ count: number; items: EntityModel[] }> {
    // searchFilters = this.toSnakeCase(searchFilters);
    // searchFiltersOr = this.toSnakeCase(searchFiltersOr);
    const limit = take <= 100 || reports ? Math.min(take, 1000000) : 100;
    const filters = searchFilters?.map((filter: SearchFilter) =>
      this.generateFilter(filter),
    );

    const [where1, params1] = this.getWhere(filters);
    let where = where1;
    const params = params1;
    // BEGIN 1: Just for testing purpose
    if (searchFiltersOr && searchFiltersOr.length > 0) {
      const orFilters = searchFiltersOr.map((filter: SearchFilter) =>
        this.generateFilter(filter),
      );
      const [where2, params2] = this.getWhere(orFilters, true, 100);
      if (where !== '') where = `(${where}) and `;
      where += `(${where2})`;
      Object.keys(params2).forEach((x) => {
        params[x] = params2[x];
      });
    }

    if (filterOperation) {
      const [where3, params3] = this.operationFilter(filterOperation);
      if (where !== '') where = `(${where}) and `;
      where += `(${where3})`;
      Object.keys(params3).forEach((x) => {
        params[x] = params3[x];
      });
    }

    if (sortBy)
      sqb = sqb.orderBy(sortBy.selector, sortBy.desc === true ? 'DESC' : 'ASC');

    if (sortBys)
      for (const sortBy of sortBys)
        sqb = sqb.addOrderBy(
          sortBy.selector,
          sortBy.desc === true ? 'DESC' : 'ASC',
        );
    // sqb = sqb.distinctOn(['structure.code'])
    // END 1

    this.addSelect<EntityModel>(sqb, select);

    if (parent !== null) {
      if (parent.parent !== 'all') {
        const subQ = getConnection()
          .createQueryBuilder()
          .select()
          // .from('structure_hierarchical_closure', 'shc')
          .from(parent.talbe.from, parent.talbe.alias)
          .andWhere(`${parent.talbe.parentField}='${parent.parent}'`)
          .getQuery();
        // const subQ = `Select * from structure_hierarchical_closure as shc where "parent_id"='${parent}'`

        sqb = sqb.innerJoin(
          '(' + subQ + ')',
          `${parent.talbe.alias}`,
          `${parent.talbe.alias}.${parent.talbe.joinTableField}=${parent.talbe.mainTableField}`,
        );
        // .andWhere(`shc.parent_id='${parent}'`)
      }
    }

    sqb = sqb.where(where, params);

    return await this.getDistinct<EntityModel>(
      distinctOn,
      sqb,
      skip,
      limit,
      parent,
      withDeleted,
    );
  }

  static operationFilter(
    filterOperation: FilterOperation,
    hash = 1000,
  ): [string, Record<string, unknown>, number] {
    if (!filterOperation.operationUnion) {
      const filter = this.generateFilter(filterOperation);
      return [...this.getWhere([filter], undefined, hash), hash + 1];
    }
    const [whereLeft, paramsLeft, hashLeft] = this.operationFilter(
      filterOperation.leftOperation,
      hash,
    );
    const [whereRight, paramsRight, hashRight] = this.operationFilter(
      filterOperation.rightOperation,
      hashLeft,
    );
    const where = `(${whereLeft}) ${filterOperation.operationUnion} (${whereRight})`;
    const params = {};
    Object.keys(paramsLeft).forEach((x) => {
      params[x] = paramsLeft[x];
    });
    Object.keys(paramsRight).forEach((x) => {
      params[x] = paramsRight[x];
    });
    return [where, params, hashRight];
  }

  /** TEST */
  static async getDistinct<EntityModel>(
    distinctOn: string[] | null,
    sqb: SelectQueryBuilder<EntityModel>,
    skip: number,
    limit: number,
    parent: ParentFilter | null,
    withDeleted = false,
  ): Promise<{
    count: number;
    items: EntityModel[];
  }> {
    if (!distinctOn || distinctOn.length === 0) {
      sqb = sqb.skip(skip).take(limit);
      if (withDeleted) sqb = sqb.withDeleted();
      const [items, count] = await sqb.getManyAndCount();
      return { count, items };
    } else {
      // await getRepository('structure_hierarchical_closure')
      // .createQueryBuilder('shc')
      // .select()
      // // .from('structure_hierarchical_closure', 'shc')
      // .where(`parent_id='${parent}'`)

      sqb = sqb.distinctOn(distinctOn);

      const count = (await sqb.getMany()).length;

      const items = await sqb.skip(skip).take(limit).getMany();

      return { count, items };
    }
  }

  /**
   * Prepare the where expression for typeorm.
   *
   * @param filters the array of filters
   * @param isOr true|false determine the where type or|and
   * @param hash number determine the number value
   */
  static getWhere(
    filters: IWhere[],
    isOr?: boolean,
    hash = 1,
  ): [string, Record<string, unknown>] {
    let where = '';
    const params = {};
    for (const filter of filters) {
      if (where !== '') {
        where = `${where} ${isOr && isOr === true ? 'or' : 'and'} `;
      }
      if (filter.operation === 'IN' || filter.operation === 'NOT IN') {
        let filterValue = '';
        if (Array.isArray(filter.value)) {
          for (let i = 0; i < filter.value.length - 1; i++) {
            filterValue += `${filter.value[i]},`;
          }
          filterValue += `${filter.value[filter.value.length - 1]}`;
        } else {
          filterValue += filter.value;
        }
        where = `${where} ${filter.field} ${filter.operation}(${filterValue})`;
      } else if (filter.operation === 'IS') {
        where = `${where} ${filter.field} IS ${filter.value as string}`;
      } else {
        where = `${where} ${filter.field} ${filter.operation} :value${hash}`;
        params[`value${hash}`] = filter.value;
        hash++;
        // where = `${where} ${filter.field} ${
        //   filter.operation
        // } :${filter.field.replace('.', '')}${hash}`;
        // params[`${filter.field.replace('.', '')}${hash}`] = filter.value;
        // hash++;
      }
    }
    return [where, params];
  }

  /**
   * @author: Daniel Alvarez Goenaga
   * @description: Tiene la responsibilidad de generar los filtros dada su operación.
   * @contributors: lmperez
   * @param filter
   */
  public static generateFilter(filter: SearchFilter): IWhere {
    const operation: string = filter.operation;
    switch (operation.toLowerCase()) {
      case 'contains':
        return {
          field: filter.field,
          operation: 'ILIKE',
          value: `%${filter.values[0]}%`,
        };
      case 'notcontains':
        return {
          field: filter.field,
          operation: 'NOT ILIKE',
          value: `%${filter.values[0]}%`,
        };
      case 'startswith':
        return {
          field: filter.field,
          operation: 'ILIKE',
          value: `${filter.values[0]}%`,
        };
      case 'endswith':
        return {
          field: filter.field,
          operation: 'ILIKE',
          value: `%${filter.values[0]}`,
        };
      case 'equalsignorecase':
        return {
          field: filter.field,
          operation: 'ILIKE',
          value: filter.values[0],
        };
      case '=':
        return {
          field: filter.field,
          operation: '=',
          value: filter.values[0],
        };
      case '<>':
        return {
          field: filter.field,
          operation: '<>',
          value: filter.values[0],
        };
      case '>':
        return { field: filter.field, operation: '>', value: filter.values[0] };
      case '>=':
        return {
          field: filter.field,
          operation: '>=',
          value: filter.values[0],
        };
      case '<':
        return { field: filter.field, operation: '<', value: filter.values[0] };
      case '<=':
        return {
          field: filter.field,
          operation: '<=',
          value: filter.values[0],
        };
      case 'in':
        return {
          field: filter.field,
          operation: 'IN',
          value: filter.values.map((x: string | number) => `'${x}'`),
        };
      case 'notin':
        return {
          field: filter.field,
          operation: 'NOT IN',
          value: filter.values.map((x: string | number) => `'${x}'`),
        };
      case 'is':
        return {
          field: filter.field,
          operation: 'IS',
          value: filter.values[0],
        };
    }
  }

  private static addSelect<EntityModel>(
    sqb: SelectQueryBuilder<EntityModel>,
    select: ISelect[],
  ): void {
    for (const s of select) {
      sqb = sqb.leftJoinAndSelect(s.key, s.alias);
    }
  }

  /**
   * Convert all ORM fields to snake case to be proccess by the database.
   * Ex. field = fullName returns field = full_name.
   *
   * @param searchFilter [{ field: string }]
   * @returns the searchFilter array with the fields to snake case.
   */
  private static toSnakeCase(searchFilter: SearchFilter[]): SearchFilter[] {
    const array = searchFilter.map((x) => {
      x.field = x.field.replace(
        /[A-Z]/g,
        (letter) => `_${letter.toLowerCase()}`,
      );
      return x;
    });
    return array;
  }
}
