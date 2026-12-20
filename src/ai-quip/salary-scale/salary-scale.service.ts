import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { SalaryScale } from './entities/salary-scale.entity';
import { SalaryScalePaginationDtoOut } from './dto/pagination-salary-scale.dto';
import { CreateSalaryScaleInput } from './dto/create-salary-scale.input';
import { UpdateSalaryScaleInput } from './dto/update-salary-scale.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';

@Injectable()
export class SalaryScaleService extends CrudServiceBase<SalaryScale> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(SalaryScale));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<SalaryScalePaginationDtoOut> {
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
        .getRepository(SalaryScale)
        .createQueryBuilder('salaryScale'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<SalaryScale> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(SalaryScale).findOne({
        where: { id },
      });
    });
  }

  async createSalaryScale(
    createSalaryScale: CreateSalaryScaleInput,
  ): Promise<SalaryScale> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(SalaryScale)
        .save(createSalaryScale);
    });
  }

  async updateSalaryScale(
    updateSalaryScale: UpdateSalaryScaleInput,
  ): Promise<SalaryScale> {
    return await this.connection.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(SalaryScale)
        .findOneOrFail({ where: { id: updateSalaryScale.id } });

      reasign(updateSalaryScale, onDB, ['id']);

      return await transactionManager.getRepository(SalaryScale).save(onDB);
    });
  }

  async removeSalaryScale(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: SalaryScale[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(SalaryScale)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  /**
   * Obtiene la escala salarial por grado.
   * Útil para los cálculos de la tarifa horaria.
   */
  async getByGrade(grade: string): Promise<SalaryScale | null> {
    return this.connection
      .getRepository(SalaryScale)
      .createQueryBuilder('salaryScale')
      .where('salaryScale.grade = :grade', { grade })
      .getOne();
  }
}
