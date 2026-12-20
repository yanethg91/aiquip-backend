import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { RepairRule } from './entities/repair-rule.entity';
import { DataSource } from 'typeorm';
import { RepairRulePaginationDtoOut } from './dto/pagination-repair-rule.dto';
import { CreateRepairRuleInput } from './dto/create-repair-rule.input';
import { UpdateRepairRuleInput } from './dto/update-repair-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class RepairRuleService extends CrudServiceBase<RepairRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(RepairRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RepairRulePaginationDtoOut> {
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
        .getRepository(RepairRule)
        .createQueryBuilder('repair-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<RepairRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RepairRule)
        .findOne({ where: { id } });
    });
  }

  async createRepairRule(
    createRepairRule: CreateRepairRuleInput,
  ): Promise<RepairRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RepairRule)
        .save(createRepairRule);
    });
  }

  async updateRepairRule(
    updateRepairRule: UpdateRepairRuleInput,
  ): Promise<RepairRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(RepairRule)
        .findOneOrFail({ where: { id: updateRepairRule.id } });
      reasign(updateRepairRule, onDB, ['id']);
      return await transactionManager.getRepository(RepairRule).save(onDB);
    });
  }

  async removeRepairRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: RepairRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(RepairRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
