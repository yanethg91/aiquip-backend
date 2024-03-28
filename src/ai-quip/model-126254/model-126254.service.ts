import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Model126254 } from './entities/model-126254.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { Model126254PaginationDtoOut } from './dto/pagination-model-126254.dto';
import { CreateModel126254Input } from './dto/create-model-126254.input';
import { UpdateModel126254Input } from './dto/update-model-126254.input';
import { Uom } from '../uom/entities/uom.entity';

@Injectable()
export class Model126254Service extends CrudServiceBase<Model126254> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Model126254));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<Model126254PaginationDtoOut> {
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
        .getRepository(Model126254)
        .createQueryBuilder('model-126254'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Model126254> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Model126254).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createModel126254(
    createModel126254: CreateModel126254Input,
  ): Promise<Model126254> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Model126254)
        .save(createModel126254);
    });
  }

  async updateModel126254(
    updateModel126254: UpdateModel126254Input,
  ): Promise<Model126254> {
    return await this.connection.transaction(async (transactionManager) => {
      const modelOnDb = await transactionManager
        .getRepository(Model126254)
        .createQueryBuilder('model')
        .leftJoinAndSelect('model.uom', 'uomId')
        .where('model.id = :id', { id: updateModel126254.id })
        .getOneOrFail();

      if (updateModel126254.descripption !== undefined) {
        modelOnDb.descripption = updateModel126254.descripption;
      }

      if (updateModel126254.uom !== undefined) {
        const new_uom = await transactionManager
          .getRepository(Uom)
          .createQueryBuilder('uom')
          .where('uom.id = :id', { id: updateModel126254.uom })
          .getOneOrFail();
        modelOnDb.uom = new_uom;
      }

      return await transactionManager
        .getRepository(Model126254)
        .save(modelOnDb);
    });
  }

  async removeModel125254(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Model126254[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Model126254)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
