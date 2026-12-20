import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { TaxRule } from './entities/tax-rule.entity';
import { DataSource } from 'typeorm';
import { TaxRulePaginationDtoOut } from './dto/pagination-tax-rule.dto';
import { CreateTaxRuleInput } from './dto/create-tax-rule.input';
import { UpdateTaxRuleInput } from './dto/update-tax-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class TaxRuleService extends CrudServiceBase<TaxRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(TaxRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<TaxRulePaginationDtoOut> {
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
      this.connection.getRepository(TaxRule).createQueryBuilder('tax-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<TaxRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TaxRule)
        .findOne({ where: { id } });
    });
  }

  async createTaxRule(createTaxRule: CreateTaxRuleInput): Promise<TaxRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TaxRule)
        .save(createTaxRule);
    });
  }

  async updateTaxRule(updateTaxRule: UpdateTaxRuleInput): Promise<TaxRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(TaxRule)
        .findOneOrFail({ where: { id: updateTaxRule.id } });
      reasign(updateTaxRule, onDB, ['id']);
      return await transactionManager.getRepository(TaxRule).save(onDB);
    });
  }

  async removeTaxRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: TaxRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(TaxRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
