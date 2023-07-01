import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CreateMachinaryTypeInput } from './dto/create-machinary-type.input';
import { MachinaryTypeDto } from './dto/machinary-type.dto';
import { MachinaryTypePaginationDtoOut } from './dto/pagination-machinary-type.dto';
import { UpdateMachinaryTypeInput } from './dto/update-machinary-type.input';
import { MachinaryType } from './entities/machinary-type.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
    ValidatorsCustom,
} from '@ai-package/nest-common';

@Injectable()
export class MachinaryTypeService extends CrudServiceBase<MachinaryType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(MachinaryType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<MachinaryTypePaginationDtoOut> {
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
        .getRepository(MachinaryType)
        .createQueryBuilder('machinarytype'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<MachinaryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachinaryType)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createMachinaryType(
    createMachinaryType: CreateMachinaryTypeInput,
  ): Promise<MachinaryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachinaryType)
        .save(createMachinaryType);
    });
  }

  async updateMachinaryType(
    updateMachinaryType: UpdateMachinaryTypeInput,
  ): Promise<MachinaryTypeDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const machinarytypeOnDB = await transactionManager
        .getRepository(MachinaryType)
        .findOne({
          where: {
            id: updateMachinaryType.id,
          },
        });

      reasign(updateMachinaryType, machinarytypeOnDB, ['id']);

      return await transactionManager
        .getRepository(MachinaryType)
        .save(machinarytypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: MachinaryType[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection.getRepository(MachinaryType).softDelete(ids);

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
