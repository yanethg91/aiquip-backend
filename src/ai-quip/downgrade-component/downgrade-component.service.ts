import { Inject, Injectable } from '@nestjs/common';
import { CreateDowngradeComponentInput } from './dto/create-downgrade-component.input';
import { UpdateDowngradeComponentInput } from './dto/update-downgrade-component.input';

import { CantDeleteAllElements } from 'src/common/error-handler/delete.error';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { DowngradeComponentDto } from './dto/downgrade-component.dto';
import { DowngradeComponentPaginationDtoOut } from './dto/pagination-downgrade-component.dto';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';

@Injectable()
export class DowngradeComponentService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<DowngradeComponentPaginationDtoOut> {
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
        .getRepository(DowngradeComponent)
        .createQueryBuilder('downgradecomponent'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<DowngradeComponent> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DowngradeComponent)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createDowngradeComponent(
    createDowngradeComponent: CreateDowngradeComponentInput,
  ): Promise<DowngradeComponentDto> {
    console.log('HERERE');
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(DowngradeComponent)
        .save(createDowngradeComponent);
    });
  }

  async updateDowngradeComponent(
    updateDowngradeComponent: UpdateDowngradeComponentInput,
  ): Promise<DowngradeComponent> {
    return await this.connection.transaction(async (transactionManager) => {
      const downgradecomponentOnDB = await transactionManager
        .getRepository(DowngradeComponent)
        .findOneOrFail({
          where: {
            id: updateDowngradeComponent.id,
          },
        });

      reasign(updateDowngradeComponent, downgradecomponentOnDB, ['id']);

      return await transactionManager
        .getRepository(DowngradeComponent)
        .save(downgradecomponentOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: DowngradeComponentDto[] = (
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
    ).items;

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager
            .getRepository(DowngradeComponent)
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
