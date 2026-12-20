import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { GreaseCostRule } from './entities/grease-cost-rule.entity';
import { DataSource } from 'typeorm';
import { GreaseCostRulePaginationDtoOut } from './dto/pagination-grease-cost-rule.dto';
import { CreateGreaseCostRuleInput } from './dto/create-grease-cost-rule.input';
import { UpdateGreaseCostRuleInput } from './dto/update-grease-cost-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class GreaseCostRuleService extends CrudServiceBase<GreaseCostRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(GreaseCostRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<GreaseCostRulePaginationDtoOut> {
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
        .getRepository(GreaseCostRule)
        .createQueryBuilder('grease-cost-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<GreaseCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(GreaseCostRule)
        .findOne({ where: { id } });
    });
  }

  async createGreaseCostRule(
    createGreaseCostRule: CreateGreaseCostRuleInput,
  ): Promise<GreaseCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(GreaseCostRule)
        .save(createGreaseCostRule);
    });
  }

  async updateGreaseCostRule(
    updateGreaseCostRule: UpdateGreaseCostRuleInput,
  ): Promise<GreaseCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(GreaseCostRule)
        .findOneOrFail({ where: { id: updateGreaseCostRule.id } });
      reasign(updateGreaseCostRule, onDB, ['id']);
      return await transactionManager.getRepository(GreaseCostRule).save(onDB);
    });
  }

  async removeGreaseCostRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: GreaseCostRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(GreaseCostRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
