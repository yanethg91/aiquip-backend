import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { SalaryGroup } from './entities/salary-group.entity';
import { SalaryGroupPaginationDtoOut } from './dto/pagination-salary-group.dto';
import { CreateSalaryGroupInput } from './dto/create-salary-group.input';
import { UpdateSalaryGroupInput } from './dto/update-salary-group.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class SalaryGroupService extends CrudServiceBase<SalaryGroup> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(SalaryGroup));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<SalaryGroupPaginationDtoOut> {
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
        .getRepository(SalaryGroup)
        .createQueryBuilder('salaryGroup'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<SalaryGroup> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(SalaryGroup).findOne({
        where: { id },
      });
    });
  }

  async createSalaryGroup(
    createSalaryGroup: CreateSalaryGroupInput,
  ): Promise<SalaryGroup> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(SalaryGroup)
        .save(createSalaryGroup);
    });
  }

  async updateSalaryGroup(
    updateSalaryGroup: UpdateSalaryGroupInput,
  ): Promise<SalaryGroup> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(SalaryGroup)
        .findOneOrFail({ where: { id: updateSalaryGroup.id } });

      reasign(updateSalaryGroup, onDB, ['id']);

      return await transactionManager.getRepository(SalaryGroup).save(onDB);
    });
  }

  async removeSalaryGroup(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: SalaryGroup[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(SalaryGroup)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
