import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { CreateMachinaryTypeInput } from './dto/create-machinary-type.input';
import { MachinaryTypeDto } from './dto/machinary-type.dto';
import { MachinaryTypePaginationDtoOut } from './dto/pagination-machinary-type.dto';
import { UpdateMachinaryTypeInput } from './dto/update-machinary-type.input';
import { MachinaryType } from './entities/machinary-type.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { CantDeleteAllElements } from 'src/common/error-handler/delete.error';
import { PersonPosition } from '../person-position/entities/person-position.entity';

@Injectable()
export class MachinaryTypeService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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

    const leftId: MachinaryTypeDto[] = (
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
            .getRepository(PersonPosition)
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
