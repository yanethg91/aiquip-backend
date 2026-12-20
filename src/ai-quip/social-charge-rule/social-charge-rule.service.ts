import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { SocialChargeRule } from './entities/social-charge-rule.entity';
import { DataSource } from 'typeorm';
import { SocialChargeRulePaginationDtoOut } from './dto/pagination-social-charge-rule.dto';
import { CreateSocialChargeRuleInput } from './dto/create-social-charge-rule.input';
import { UpdateSocialChargeRuleInput } from './dto/update-social-charge-rule.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class SocialChargeRuleService extends CrudServiceBase<SocialChargeRule> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(SocialChargeRule));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<SocialChargeRulePaginationDtoOut> {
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
        .getRepository(SocialChargeRule)
        .createQueryBuilder('social-charge-rule'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<SocialChargeRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(SocialChargeRule)
        .findOne({ where: { id } });
    });
  }

  async createSocialChargeRule(
    createSocialChargeRule: CreateSocialChargeRuleInput,
  ): Promise<SocialChargeRule> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(SocialChargeRule)
        .save(createSocialChargeRule);
    });
  }

  async updateSocialChargeRule(
    updateSocialChargeRule: UpdateSocialChargeRuleInput,
  ): Promise<SocialChargeRule> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(SocialChargeRule)
        .findOneOrFail({ where: { id: updateSocialChargeRule.id } });
      reasign(updateSocialChargeRule, onDB, ['id']);
      return await transactionManager
        .getRepository(SocialChargeRule)
        .save(onDB);
    });
  }

  async removeSocialChargeRule(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: SocialChargeRule[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(SocialChargeRule)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
