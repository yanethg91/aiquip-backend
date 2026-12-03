import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { TaxType } from './entities/tax-type.entity';
import { TaxTypePaginationDtoOut } from './dto/pagination-tax-type.dto';
import { CreateTaxTypeInput } from './dto/create-tax-type.input';
import { UpdateTaxTypeInput } from './dto/update-tax-type.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class TaxTypeService extends CrudServiceBase<TaxType> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(TaxType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<TaxTypePaginationDtoOut> {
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
        .getRepository(TaxType)
        .createQueryBuilder('taxType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<TaxType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(TaxType).findOne({
        where: { id },
      });
    });
  }

  async createTaxType(
    createTaxType: CreateTaxTypeInput,
  ): Promise<TaxType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TaxType)
        .save(createTaxType);
    });
  }

  async updateTaxType(
    updateTaxType: UpdateTaxTypeInput,
  ): Promise<TaxType> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(TaxType)
        .findOneOrFail({ where: { id: updateTaxType.id } });

      reasign(updateTaxType, onDB, ['id']);

      return await transactionManager.getRepository(TaxType).save(onDB);
    });
  }

  async removeTaxType(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: TaxType[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(TaxType)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}