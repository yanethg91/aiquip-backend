import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DepreciationRule } from './entities/depreciation-rule.entity';
import { DataSource } from 'typeorm';
import { DepreciationRulePaginationDtoOut } from './dto/pagination-depreciation-rule.dto';
import { CreateDepreciationRuleInput } from './dto/create-depreciation-rule.input';
import { UpdateDepreciationRuleInput } from './dto/update-depreciation-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class DepreciationRuleService extends CrudServiceBase<DepreciationRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(DepreciationRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<DepreciationRulePaginationDtoOut> {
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
        .getRepository(DepreciationRule)
        .createQueryBuilder('depreciation-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<DepreciationRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DepreciationRule)
        .findOne({ where: { id } });
    });
  }

  async createDepreciationRule(
    createDepreciationRule: CreateDepreciationRuleInput,
  ): Promise<DepreciationRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DepreciationRule)
        .save(createDepreciationRule);
    });
  }

  async updateDepreciationRule(
    updateDepreciationRule: UpdateDepreciationRuleInput,
  ): Promise<DepreciationRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(DepreciationRule)
        .findOneOrFail({ where: { id: updateDepreciationRule.id } });
      reasign(updateDepreciationRule, onDB, ['id']);
      return await transactionManager
        .getRepository(DepreciationRule)
        .save(onDB);
    });
  }

  async removeDepreciationRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: DepreciationRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(DepreciationRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
