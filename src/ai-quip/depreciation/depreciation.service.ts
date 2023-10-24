import { Inject, Injectable } from '@nestjs/common';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { DepreciationPaginationDtoOut } from './dto/pagination-equipment.dto';
import { Depreciation } from './entities/depreciation.entity';

@Injectable()
export class DepreciationService extends CrudServiceBase<Depreciation> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Depreciation));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<DepreciationPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection
        .getRepository(Depreciation)
        .createQueryBuilder('Depreciation'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Depreciation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Depreciation)
        .findOneOrFail({
          where: {
            id: id,
          },
          relations: ['Depreciation'],
        });
    });
  }

  /**
   * Creates a Doc Mincon entity
   * @param createDepreciation
   */
  async createDepreciation(
    createDepreciation: CreateDepreciationInput,
  ): Promise<Depreciation> {
    console.log(createDepreciation);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Depreciation)
        .save(createDepreciation);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Depreciation[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Depreciation)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
