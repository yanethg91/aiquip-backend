import { Inject, Injectable } from '@nestjs/common';
import { CreateEngineTypeInput } from './dto/create-engine-type.input';
import { UpdateEngineTypeInput } from './dto/update-engine-type.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { EngineTypePaginationDtoOut } from './dto/pagination-engine-type.dto';
import { EngineType } from './entities/engine-type.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { CurrentSituationDto } from '../current-situation/dto/current-sittuation.dto';
import { CurrentSituation } from '../current-situation/entities/current-situation.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { EngineTypeDto } from './dto/engine-type.dto';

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
    console.log(createEngineType);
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

    const leftId: EngineTypeDto[] = (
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

    console.log(leftId);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager.getRepository(EngineType).softRemove(leftId);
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
