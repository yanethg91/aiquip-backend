import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Coefficient } from './entities/coefficient.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CoefficientPaginationDtoOut } from './dto/pagination-coefficient.dto';
import { CreateCoefficientInput } from './dto/create-coefficient.input';
import { UpdateCoefficientInput } from './dto/update-coefficient.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class CoefficientService extends CrudServiceBase<Coefficient> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(Coefficient));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<CoefficientPaginationDtoOut> {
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
      this.conecction
        .getRepository(Coefficient)
        .createQueryBuilder('coefficient'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Coefficient> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Coefficient).findOne({
        where: { id },
      });
    });
  }

  async createCoefficient(
    createCoefficient: CreateCoefficientInput,
  ): Promise<Coefficient> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Coefficient)
        .save(createCoefficient);
    });
  }

  async updateCoefficient(
    updateCoefficient: UpdateCoefficientInput,
  ): Promise<Coefficient> {
    return await this.conecction.transaction(async (transactionManager) => {
      const onDB = await transactionManager
        .getRepository(Coefficient)
        .findOneOrFail({ where: { id: updateCoefficient.id } });

      reasign(updateCoefficient, onDB, ['id']);

      return await transactionManager.getRepository(Coefficient).save(onDB);
    });
  }

  async removeCoefficient(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Coefficient[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.conecction
      .getRepository(Coefficient)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  /**
   * Obtiene el valor de un coeficiente por su tipo.
   * Útil para los cálculos de la Ficha de Costo.
   */
  async getByType(type: string): Promise<Coefficient | null> {
    return this.conecction
      .getRepository(Coefficient)
      .createQueryBuilder('coefficient')
      .where('coefficient.type = :type', { type })
      .getOne();
  }
}
