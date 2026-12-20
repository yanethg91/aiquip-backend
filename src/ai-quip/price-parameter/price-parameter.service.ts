import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { PriceParameter } from './entities/price-parameter.entity';
import { PriceParameterPaginationDtoOut } from './dto/pagination-price-parameter.dto';
import { CreatePriceParameterInput } from './dto/create-price-parameter.input';
import { UpdatePriceParameterInput } from './dto/update-price-parameter.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class PriceParameterService extends CrudServiceBase<PriceParameter> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(PriceParameter));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<PriceParameterPaginationDtoOut> {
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
        .getRepository(PriceParameter)
        .createQueryBuilder('priceParameter'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<PriceParameter> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(PriceParameter).findOne({
        where: { id },
      });
    });
  }

  async createPriceParameter(
    createPriceParameter: CreatePriceParameterInput,
  ): Promise<PriceParameter> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(PriceParameter)
        .save(createPriceParameter);
    });
  }

  async updatePriceParameter(
    updatePriceParameter: UpdatePriceParameterInput,
  ): Promise<PriceParameter> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(PriceParameter)
        .findOneOrFail({ where: { id: updatePriceParameter.id } });

      reasign(updatePriceParameter, onDB, ['id']);

      return await transactionManager.getRepository(PriceParameter).save(onDB);
    });
  }

  async removePriceParameter(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: PriceParameter[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(PriceParameter)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  /**
   * Obtiene el parámetro de precio más reciente por código.
   */
  async getLatestByCode(code: string): Promise<PriceParameter | null> {
    return this.connection
      .getRepository(PriceParameter)
      .createQueryBuilder('priceParameter')
      .where('priceParameter.code = :code', { code })
      .orderBy('priceParameter.effectiveDate', 'DESC')
      .getOne();
  }
}
