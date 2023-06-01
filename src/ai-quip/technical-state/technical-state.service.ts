import { Inject, Injectable } from '@nestjs/common';
import { CreateTechnicalStateInput } from './dto/create-technical-state.input';
import { UpdateTechnicalStateInput } from './dto/update-technical-state.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { TechnicalStatePaginationDtoOut } from './dto/pagination-techical-state.dto';
import { TechnicalState } from './entities/technical-state.entity';
import { PersonPositionDto } from '../person-position/dto/person-position.dto';
import { PersonPosition } from '../person-position/entities/person-position.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { TechnicalStateDto } from './dto/technical-states.dto';

@Injectable()
export class TechnicalStateService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<TechnicalStatePaginationDtoOut> {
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
        .getRepository(TechnicalState)
        .createQueryBuilder('technicalState'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<TechnicalState> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TechnicalState)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createTechnicalState(
    createTechnicalState: CreateTechnicalStateInput,
  ): Promise<TechnicalState> {
    console.log(createTechnicalState);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TechnicalState)
        .save(createTechnicalState);
    });
  }

  async updateTechnicalState(
    updateTechnicalState: UpdateTechnicalStateInput,
  ): Promise<TechnicalState> {
    return await this.connection.transaction(async (transactionManager) => {
      const technicalstateOnDB = await transactionManager
        .getRepository(TechnicalState)
        .findOne({
          where: {
            id: updateTechnicalState.id,
          },
        });

      reasign(updateTechnicalState, technicalstateOnDB, ['id']);

      return await transactionManager
        .getRepository(TechnicalState)
        .save(technicalstateOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: TechnicalStateDto[] = (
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
          await transactionManager
            .getRepository(TechnicalState)
            .softRemove(leftId);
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
