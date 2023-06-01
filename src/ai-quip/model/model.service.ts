import { Inject, Injectable } from '@nestjs/common';
import { CreateModelInput } from './dto/create-model.input';
import { UpdateModelInput } from './dto/update-model.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { ModelPaginationDtoOut } from './dto/pagination-model.dto';
import { Model } from './entities/model.entity';
import { EquipmentTypeDto } from '../equipment-type/dto/equipment-type.dto';
import { EquipmentType } from '../equipment-type/entities/equipment-type.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { ModelDto } from './dto/model.dto';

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

    const leftId: ModelDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'id',
            values: ids,
            operation: AllowedOperation.in,
          },
        ],
      })
    ).items;

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(Model).softRemove(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(`Error del servidor al borrar.`);
    }

    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos.`,
      );
    }
    return true;
  }
}
