import { Inject, Injectable } from '@nestjs/common';
import { CreateCurrentSituationInput } from './dto/create-current-situation.input';
import { UpdateCurrentSituationInput } from './dto/update-current-situation.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { CurrentSituationPaginationDtoOut } from './dto/pagination-current-situation.dto';
import { CurrentSituation } from './entities/current-situation.entity';
import { BrandDto } from '../brand/dto/brand.dto';
import { Brand } from '../brand/entities/brand.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { CurrentSituationDto } from './dto/current-sittuation.dto';

@Injectable()
export class CurrentSituationService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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
    console.log(createCurrentSituation);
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

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: CurrentSituationDto[] = (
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
          await transactionManager
            .getRepository(CurrentSituation)
            .softRemove(leftId);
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
