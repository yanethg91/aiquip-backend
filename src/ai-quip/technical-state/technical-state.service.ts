import { Inject, Injectable } from '@nestjs/common';
import { CreateTechnicalStateInput } from './dto/create-technical-state.input';
import { UpdateTechnicalStateInput } from './dto/update-technical-state.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { TechnicalStatePaginationDtoOut } from './dto/pagination-techical-state.dto';
import { TechnicalState } from './entities/technical-state.entity';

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
        .createQueryBuilder('technicalstate'),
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

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager
        .getRepository(TechnicalState)
        .find({
          where: {
            id: In(ids),
          },
        });
      await transactionManager
        .getRepository(TechnicalState)
        .softRemove(elements);
    });
  }
}
