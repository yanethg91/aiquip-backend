import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { CapitalCostRule } from './entities/capital-cost-rule.entity';
import { DataSource } from 'typeorm';
import { CapitalCostRulePaginationDtoOut } from './dto/pagination-capital-cost-rule.dto';
import { CreateCapitalCostRuleInput } from './dto/create-capital-cost-rule.input';
import { UpdateCapitalCostRuleInput } from './dto/update-capital-cost-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class CapitalCostRuleService extends CrudServiceBase<CapitalCostRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(CapitalCostRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<CapitalCostRulePaginationDtoOut> {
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
        .getRepository(CapitalCostRule)
        .createQueryBuilder('capital-cost-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<CapitalCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(CapitalCostRule)
        .findOne({ where: { id } });
    });
  }

  async createCapitalCostRule(
    createCapitalCostRule: CreateCapitalCostRuleInput,
  ): Promise<CapitalCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(CapitalCostRule)
        .save(createCapitalCostRule);
    });
  }

  async updateCapitalCostRule(
    updateCapitalCostRule: UpdateCapitalCostRuleInput,
  ): Promise<CapitalCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(CapitalCostRule)
        .findOneOrFail({ where: { id: updateCapitalCostRule.id } });
      reasign(updateCapitalCostRule, onDB, ['id']);
      return await transactionManager.getRepository(CapitalCostRule).save(onDB);
    });
  }

  async removeCapitalCostRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: CapitalCostRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(CapitalCostRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
