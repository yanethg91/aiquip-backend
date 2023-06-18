import { Inject, Injectable } from '@nestjs/common';
import { CreateDowngradeComponentStateInput } from './dto/create-downgrade-component-state.input';
import { UpdateDowngradeComponentStateInput } from './dto/update-downgrade-component-state.input';
import {
  PaginateDTO,
  Pagination,
  AllowedOperation,
} from '@ai-package/nestjs-common';
import { CantDeleteAllElements } from 'src/common/error-handler/delete.error';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { DowngradeComponentStateDto } from './dto/downgrade-component-state.dto';
import { DowngradeComponentStatePaginationDtoOut } from './dto/pagination-downgrade-component-state.dto';
import { DowngradeComponentState } from './entities/downgrade-component-state.entity';

@Injectable()
export class DowngradeComponentStateService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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
        .createQueryBuilder('downgradecomponentstate'),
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

    const leftId: DowngradeComponentStateDto[] = (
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
            .getRepository(DowngradeComponentState)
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
