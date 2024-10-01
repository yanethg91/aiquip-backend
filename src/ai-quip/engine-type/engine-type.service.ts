import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { CreateEngineTypeInput } from './dto/create-engine-type.input';
import { EngineTypePaginationDtoOut } from './dto/pagination-engine-type.dto';
import { UpdateEngineTypeInput } from './dto/update-engine-type.input';
import { EngineType } from './entities/engine-type.entity';
import { ValidatorsCustom } from '../../common/validators/validators.custom';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';

@Injectable()
export class EngineTypeService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EngineTypePaginationDtoOut> {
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
        .getRepository(EngineType)
        .createQueryBuilder('enginetype'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(EngineType).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createEngineType(
    createEngineType: CreateEngineTypeInput,
  ): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EngineType)
        .save(createEngineType);
    });
  }

  async updateEngineType(
    updateEngineType: UpdateEngineTypeInput,
  ): Promise<EngineType> {
    return await this.connection.transaction(async (transactionManager) => {
      const enginetypeOnDB = await transactionManager
        .getRepository(EngineType)
        .findOneOrFail({
          where: {
            id: updateEngineType.id,
          },
        });

      reasign(updateEngineType, enginetypeOnDB, ['id']);

      return await transactionManager
        .getRepository(EngineType)
        .save(enginetypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: string[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'id',
            values: ids,
            operation: AllowedOperation.IN,
          },
        ],
      })
    ).items.map((data) => data.id);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(EngineType).delete(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(`Error del servidor al eliminar.`);
    }

    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos.`,
      );
    }
    return true;
  }
}
