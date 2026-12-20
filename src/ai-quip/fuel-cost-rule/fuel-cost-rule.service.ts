import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { FuelCostRule } from './entities/fuel-cost-rule.entity';
import { DataSource } from 'typeorm';
import { FuelCostRulePaginationDtoOut } from './dto/pagination-fuel-cost-rule.dto';
import { CreateFuelCostRuleInput } from './dto/create-fuel-cost-rule.input';
import { UpdateFuelCostRuleInput } from './dto/update-fuel-cost-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class FuelCostRuleService extends CrudServiceBase<FuelCostRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(FuelCostRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<FuelCostRulePaginationDtoOut> {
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
        .getRepository(FuelCostRule)
        .createQueryBuilder('fuel-cost-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<FuelCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(FuelCostRule)
        .findOne({ where: { id } });
    });
  }

  async createFuelCostRule(
    createFuelCostRule: CreateFuelCostRuleInput,
  ): Promise<FuelCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(FuelCostRule)
        .save(createFuelCostRule);
    });
  }

  async updateFuelCostRule(
    updateFuelCostRule: UpdateFuelCostRuleInput,
  ): Promise<FuelCostRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(FuelCostRule)
        .findOneOrFail({ where: { id: updateFuelCostRule.id } });
      reasign(updateFuelCostRule, onDB, ['id']);
      return await transactionManager.getRepository(FuelCostRule).save(onDB);
    });
  }

  async removeFuelCostRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: FuelCostRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(FuelCostRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
