import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { CreateModelInput } from './dto/create-model.input';
import { ModelPaginationDtoOut } from './dto/pagination-model.dto';
import { UpdateModelInput } from './dto/update-model.input';
import { Model } from './entities/model.entity';
import { Brand } from '../brand/entities/brand.entity';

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

  async findAllByBrandId(
    paginate: PaginateDTO,
    brandId: string,
  ): Promise<ModelPaginationDtoOut> {
    const brand: Brand = await this.connection.transaction(async (manager) => {
      return await manager
        .getRepository(Brand)
        .findOne({ where: { id: brandId }, relations: ['models'] });
    });
    if (!brand) {
      throw new Error(
        `La marca con ID: ${brandId} no se encuentra en el sistema.`,
      );
    }

    const query = this.connection
      .getRepository(Model)
      .createQueryBuilder('model')
      .leftJoinAndSelect('model.brand', 'brand')
      .where('brand.id = :brandId', { brandId: brand.id })
      .orderBy('model.createdAt', 'ASC');

    const data = await query.skip(paginate.skip).take(100).getMany();

    return {
      count: data.length,
      items: data,
    };
  }

  async findOne(id: string): Promise<Model> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Model).findOneOrFail({
        where: {
          id: id,
        },
        relations: ['brand'],
      });
    });
  }

  async getModelCodeByName(name: string): Promise<string> {
    return await this.connection.transaction(async (transactionManager) => {
      const model = await transactionManager.getRepository(Model).findOne({
        where: { name },
      });
      return model ? model.code : null;
    });
  }

  async createModel(createModel: CreateModelInput): Promise<Model> {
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
          loadRelationIds: true,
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
