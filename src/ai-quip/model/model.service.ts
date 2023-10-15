import { Inject, Injectable } from '@nestjs/common';
import { CreateModelInput } from './dto/create-model.input';
import { UpdateModelInput } from './dto/update-model.input';
import {
  AllowedOperation,
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { ModelPaginationDtoOut } from './dto/pagination-model.dto';
import { Model } from './entities/model.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { ModelDto } from './dto/model.dto';

@Injectable()
export class ModelService extends CrudServiceBase<Model> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Model));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<ModelPaginationDtoOut> {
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
      this.connection.getRepository(Model).createQueryBuilder('model'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Model> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Model).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createModel(createModel: CreateModelInput): Promise<Model> {
    console.log(createModel);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Model).save(createModel);
    });
  }

  async updateModel(updateModel: UpdateModelInput): Promise<Model> {
    return await this.connection.transaction(async (transactionManager) => {
      const modelOnDB = await transactionManager
        .getRepository(Model)
        .findOneOrFail({
          where: {
            id: updateModel.id,
          },
        });

      reasign(updateModel, modelOnDB, ['id']);

      return await transactionManager.getRepository(Model).save(modelOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: Model[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['classifier']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Model)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
