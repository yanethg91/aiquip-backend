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
import { CreateCurrentSituationInput } from './dto/create-current-situation.input';
import { CurrentSituationPaginationDtoOut } from './dto/pagination-current-situation.dto';
import { UpdateCurrentSituationInput } from './dto/update-current-situation.input';
import { CurrentSituation } from './entities/current-situation.entity';

@Injectable()
export class CurrentSituationService extends CrudServiceBase<CurrentSituation> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(CurrentSituation));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<CurrentSituationPaginationDtoOut> {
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
        .getRepository(CurrentSituation)
        .createQueryBuilder('currentSituation'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<CurrentSituation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(CurrentSituation)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createCurrentSituation(
    createCurrentSituation: CreateCurrentSituationInput,
  ): Promise<CurrentSituation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(CurrentSituation)
        .save(createCurrentSituation);
    });
  }

  async updateCurrentSituation(
    updateCurrentSituation: UpdateCurrentSituationInput,
  ): Promise<CurrentSituation> {
    return await this.connection.transaction(async (transactionManager) => {
      const currentsituationOnDB = await transactionManager
        .getRepository(CurrentSituation)
        .findOneOrFail({
          where: {
            id: updateCurrentSituation.id,
          },
        });

      reasign(updateCurrentSituation, currentsituationOnDB, ['id']);

      return await transactionManager
        .getRepository(CurrentSituation)
        .save(currentsituationOnDB);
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
  //         await transactionManager
  //           .getRepository(CurrentSituationEntity)
  //           .delete(leftId);
  //       }));
  //   } catch (_) {
  //     throw new CantDeleteAllElements(`Error del servidor al eliminar.`);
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

    let leftId: CurrentSituation[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['equipment']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(CurrentSituation)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
