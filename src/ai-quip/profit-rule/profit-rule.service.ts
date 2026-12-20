import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { ProfitRule } from './entities/profit-rule.entity';
import { DataSource } from 'typeorm';
import { ProfitRulePaginationDtoOut } from './dto/pagination-profit-rule.dto';
import { CreateProfitRuleInput } from './dto/create-profit-rule.input';
import { UpdateProfitRuleInput } from './dto/update-profit-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class ProfitRuleService extends CrudServiceBase<ProfitRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(ProfitRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<ProfitRulePaginationDtoOut> {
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
        .getRepository(ProfitRule)
        .createQueryBuilder('profit-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<ProfitRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(ProfitRule)
        .findOne({ where: { id } });
    });
  }

  async createProfitRule(
    createProfitRule: CreateProfitRuleInput,
  ): Promise<ProfitRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(ProfitRule)
        .save(createProfitRule);
    });
  }

  async updateProfitRule(
    updateProfitRule: UpdateProfitRuleInput,
  ): Promise<ProfitRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(ProfitRule)
        .findOneOrFail({ where: { id: updateProfitRule.id } });
      reasign(updateProfitRule, onDB, ['id']);
      return await transactionManager.getRepository(ProfitRule).save(onDB);
    });
  }

  async removeProfitRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: ProfitRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(ProfitRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
