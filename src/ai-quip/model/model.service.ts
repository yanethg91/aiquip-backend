import { Inject, Injectable } from '@nestjs/common';
import { CreateModelInput } from './dto/create-model.input';
import { UpdateModelInput } from './dto/update-model.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { ModelPaginationDtoOut } from './dto/pagination-model.dto';
import { Model } from './entities/model.entity';

@Injectable()
export class ModelService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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
      const modelOnDB = await transactionManager.getRepository(Model).findOne({
        where: {
          id: updateModel.id,
        },
      });

      reasign(updateModel, modelOnDB, ['id']);

      return await transactionManager.getRepository(Model).save(modelOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager.getRepository(Model).find({
        where: {
          id: In(ids),
        },
      });
      await transactionManager.getRepository(Model).softRemove(elements);
    });
  }
}
