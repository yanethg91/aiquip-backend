import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { InsuranceRate } from './entities/insurance-rate.entity';
import { InsuranceRatePaginationDtoOut } from './dto/pagination-insurance-rate.dto';
import { CreateInsuranceRateInput } from './dto/create-insurance-rate.input';
import { UpdateInsuranceRateInput } from './dto/update-insurance-rate.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class InsuranceRateService extends CrudServiceBase<InsuranceRate> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(InsuranceRate));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<InsuranceRatePaginationDtoOut> {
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
        .getRepository(InsuranceRate)
        .createQueryBuilder('insuranceRate'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<InsuranceRate> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(InsuranceRate).findOne({
        where: { id },
      });
    });
  }

  async createInsuranceRate(
    createInsuranceRate: CreateInsuranceRateInput,
  ): Promise<InsuranceRate> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(InsuranceRate)
        .save(createInsuranceRate);
    });
  }

  async updateInsuranceRate(
    updateInsuranceRate: UpdateInsuranceRateInput,
  ): Promise<InsuranceRate> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(InsuranceRate)
        .findOneOrFail({ where: { id: updateInsuranceRate.id } });

      reasign(updateInsuranceRate, onDB, ['id']);

      return await transactionManager.getRepository(InsuranceRate).save(onDB);
    });
  }

  async removeInsuranceRate(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: InsuranceRate[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(InsuranceRate)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  /**
   * Obtiene la tasa de seguro vigente más reciente.
   */
  async getLatest(): Promise<InsuranceRate | null> {
    return this.connection
      .getRepository(InsuranceRate)
      .createQueryBuilder('insuranceRate')
      .orderBy('insuranceRate.effectiveDate', 'DESC')
      .getOne();
  }
}
