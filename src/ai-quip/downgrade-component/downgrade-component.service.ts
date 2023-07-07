import { Inject, Injectable } from '@nestjs/common';
import { CreateDowngradeComponentInput } from './dto/create-downgrade-component.input';
import { UpdateDowngradeComponentInput } from './dto/update-downgrade-component.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { DowngradeComponentDto } from './dto/downgrade-component.dto';
import { DowngradeComponentPaginationDtoOut } from './dto/pagination-downgrade-component.dto';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { MachineryType } from '../machinery-type/entities/machinery-type.entity';

@Injectable()
export class DowngradeComponentService extends CrudServiceBase<DowngradeComponent> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(DowngradeComponent));
  }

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

    const leftId: MachineryType[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection.getRepository(MachineryType).softDelete(ids);

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
