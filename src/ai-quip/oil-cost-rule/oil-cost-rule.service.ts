import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { OilCostRule } from './entities/oil-cost-rule.entity';
import { DataSource } from 'typeorm';
import { OilCostRulePaginationDtoOut } from './dto/pagination-oil-cost-rule.dto';
import { CreateOilCostRuleInput } from './dto/create-oil-cost-rule.input';
import { UpdateOilCostRuleInput } from './dto/update-oil-cost-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilCostRuleService extends CrudServiceBase<OilCostRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(OilCostRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<OilCostRulePaginationDtoOut> {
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
        .getRepository(OilCostRule)
        .createQueryBuilder('oil-cost-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<OilCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(OilCostRule)
        .findOne({ where: { id } });
    });
  }

  async createOilCostRule(
    createOilCostRule: CreateOilCostRuleInput,
  ): Promise<OilCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(OilCostRule)
        .save(createOilCostRule);
    });
  }

  async updateOilCostRule(
    updateOilCostRule: UpdateOilCostRuleInput,
  ): Promise<OilCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(OilCostRule)
        .findOneOrFail({ where: { id: updateOilCostRule.id } });
      reasign(updateOilCostRule, onDB, ['id']);
      return await transactionManager.getRepository(OilCostRule).save(onDB);
    });
  }

  async removeOilCostRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: OilCostRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(OilCostRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
