import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  reasign,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { MachineryType } from './entities/machinery-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { MachineryTypePaginationDtoOut } from './dto/pagination-machinary-type.dto';
import { CreateMachineryTypeInput } from './dto/create-machinery-type.input';
import { UpdateMachineryTypeInput } from './dto/update-machinery-type.input';

@Injectable()
export class MachineryTypeService extends CrudServiceBase<MachineryType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(MachineryType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<MachineryTypePaginationDtoOut> {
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
        .getRepository(MachineryType)
        .createQueryBuilder('machineryType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<MachineryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachineryType)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createMachineryType(
    createMachinaryType: CreateMachineryTypeInput,
  ): Promise<MachineryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachineryType)
        .save(createMachinaryType);
    });
  }

  async updateMachineryType(
    updateMachinaryType: UpdateMachineryTypeInput,
  ): Promise<MachineryType> {
    return await this.connection.transaction(async (transactionManager) => {
      const machinarytypeOnDB = await transactionManager
        .getRepository(MachineryType)
        .findOne({
          where: {
            id: updateMachinaryType.id,
          },
        });

      reasign(updateMachinaryType, machinarytypeOnDB, ['id']);

      return await transactionManager
        .getRepository(MachineryType)
        .save(machinarytypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: MachineryType[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['classifier']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(MachineryType)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
