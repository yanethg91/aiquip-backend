import { Inject, Injectable } from '@nestjs/common';
import { CreateDowngradeComponentStateInput } from './dto/create-downgrade-component-state.input';
import { UpdateDowngradeComponentStateInput } from './dto/update-downgrade-component-state.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { DowngradeComponentStateDto } from './dto/downgrade-component-state.dto';
import { DowngradeComponentStatePaginationDtoOut } from './dto/pagination-downgrade-component-state.dto';
import { DowngradeComponentState } from './entities/downgrade-component-state.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { MachineryType } from '../machinery-type/entities/machinery-type.entity';

@Injectable()
export class DowngradeComponentStateService extends CrudServiceBase<DowngradeComponentState> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(DowngradeComponentState));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<DowngradeComponentStatePaginationDtoOut> {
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
        .getRepository(DowngradeComponentState)
        .createQueryBuilder('downgradeComponentState'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<DowngradeComponentState> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DowngradeComponentState)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createDowngradeComponentState(
    createDowngradeComponentState: CreateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentStateDto> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DowngradeComponentState)
        .save(createDowngradeComponentState);
    });
  }

  async updateDowngradeComponentState(
    updateDowngradeComponentState: UpdateDowngradeComponentStateInput,
  ): Promise<DowngradeComponentState> {
    return await this.connection.transaction(async (transactionManager) => {
      const downgradecomponentstateOnDB = await transactionManager
        .getRepository(DowngradeComponentState)
        .findOneOrFail({
          where: {
            id: updateDowngradeComponentState.id,
          },
        });

      reasign(updateDowngradeComponentState, downgradecomponentstateOnDB, [
        'id',
      ]);

      return await transactionManager
        .getRepository(DowngradeComponentState)
        .save(downgradecomponentstateOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: DowngradeComponentState[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(DowngradeComponentState)
      .softDelete(ids);

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
