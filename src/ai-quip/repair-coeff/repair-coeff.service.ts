import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { RepairCoeff } from './entities/repair-coeff.entity';
import { RepairCoeffPaginationDtoOut } from './dto/pagination-repair-coeff.dto';
import { CreateRepairCoeffInput } from './dto/create-repair-coeff.input';
import { UpdateRepairCoeffInput } from './dto/update-repair-coeff.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class RepairCoeffService extends CrudServiceBase<RepairCoeff> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(RepairCoeff));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RepairCoeffPaginationDtoOut> {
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
        .getRepository(RepairCoeff)
        .createQueryBuilder('repairCoeff'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<RepairCoeff> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(RepairCoeff).findOne({
        where: { id },
      });
    });
  }

  async createRepairCoeff(
    createRepairCoeff: CreateRepairCoeffInput,
  ): Promise<RepairCoeff> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RepairCoeff)
        .save(createRepairCoeff);
    });
  }

  async updateRepairCoeff(
    updateRepairCoeff: UpdateRepairCoeffInput,
  ): Promise<RepairCoeff> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(RepairCoeff)
        .findOneOrFail({ where: { id: updateRepairCoeff.id } });

      reasign(updateRepairCoeff, onDB, ['id']);

      return await transactionManager.getRepository(RepairCoeff).save(onDB);
    });
  }

  async removeRepairCoeff(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: RepairCoeff[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(RepairCoeff)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  /**
   * Obtiene el coeficiente por categoría.
   */
  async getByCategory(category: string): Promise<RepairCoeff | null> {
    return this.connection
      .getRepository(RepairCoeff)
      .createQueryBuilder('repairCoeff')
      .where('repairCoeff.category = :category', { category })
      .getOne();
  }
}
