import { Inject, Injectable } from '@nestjs/common';
import { CreateCurrentSituationInput } from './dto/create-current-situation.input';
import { UpdateCurrentSituationInput } from './dto/update-current-situation.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EngineType } from '../engine-type/entities/engine-type.entity';
import { CurrentSituationPaginationDtoOut } from './dto/pagination-current-situation.dto';
import { CurrentSituation } from './entities/current-situation.entity';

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
        .createQueryBuilder('currentsituation'),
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
        .findOne({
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

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager
        .getRepository(CurrentSituation)
        .find({
          where: {
            id: In(ids),
          },
        });
      await transactionManager.getRepository(EngineType).softRemove(elements);
    });
  }
}
