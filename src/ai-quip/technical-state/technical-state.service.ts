import {
  AllowedOperation,
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { CreateTechnicalStateInput } from './dto/create-technical-state.input';
import { TechnicalStatePaginationDtoOut } from './dto/pagination-techical-state.dto';
import { UpdateTechnicalStateInput } from './dto/update-technical-state.input';
import { TechnicalState } from './entities/technical-state.entity';

@Injectable()
export class TechnicalStateService extends CrudServiceBase<TechnicalState> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(TechnicalState));
  }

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

  // async remove(ids: string[]): Promise<boolean> {
  //   ValidatorsCustom.emptyArray(ids);

  //   const leftId: string[] = (
  //     await this.findAllPagination({
  //       skip: 0,
  //       take: -1,
  //       searchFields: [
  //         {
  //           field: 'id',
  //           values: ids,
  //           operation: AllowedOperation.IN,
  //         },
  //       ],
  //     })
  //   ).items.map((data) => data.id);

  //   try {
  //     leftId.length > 0 &&
  //       (await this.connection.transaction(async (transactionManager) => {
  //         await transactionManager.getRepository(TechnicalState).delete(leftId);
  //       }));
  //   } catch (_) {
  //     throw new CantDeleteAllElements(`Error del servidor al borrar.`);
  //   }

  //   if (leftId.length < ids.length) {
  //     throw new CantDeleteAllElements(
  //       `No se pudieron borrar todos los elementos.`,
  //     );
  //   }
  //   return true;
  // }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: TechnicalState[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['equipment']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(TechnicalState)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
