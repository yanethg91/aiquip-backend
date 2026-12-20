import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { LaborCostRule } from './entities/labor-cost-rule.entity';
import { DataSource } from 'typeorm';
import { LaborCostRulePaginationDtoOut } from './dto/pagination-labor-cost-rule.dto';
import { CreateLaborCostRuleInput } from './dto/create-labor-cost-rule.input';
import { UpdateLaborCostRuleInput } from './dto/update-labor-cost-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class LaborCostRuleService extends CrudServiceBase<LaborCostRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(LaborCostRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<LaborCostRulePaginationDtoOut> {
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
        .getRepository(LaborCostRule)
        .createQueryBuilder('labor-cost-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<LaborCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(LaborCostRule)
        .findOne({ where: { id } });
    });
  }

  async createLaborCostRule(
    createLaborCostRule: CreateLaborCostRuleInput,
  ): Promise<LaborCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(LaborCostRule)
        .save(createLaborCostRule);
    });
  }

  async updateLaborCostRule(
    updateLaborCostRule: UpdateLaborCostRuleInput,
  ): Promise<LaborCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(LaborCostRule)
        .findOneOrFail({ where: { id: updateLaborCostRule.id } });
      reasign(updateLaborCostRule, onDB, ['id']);
      return await transactionManager.getRepository(LaborCostRule).save(onDB);
    });
  }

  async removeLaborCostRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: LaborCostRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(LaborCostRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
