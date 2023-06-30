import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { CreateMachineryTypeInput } from './dto/create-Machinery-type.input';
import { MachineryTypeDto } from './dto/Machinery-type.dto';
import { MachineryTypePaginationDtoOut } from './dto/pagination-Machinery-type.dto';
import { UpdateMachineryTypeInput } from './dto/update-Machinery-type.input';
import { MachineryType } from './entities/Machinery-type.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { CantDeleteAllElements } from 'src/common/error-handler/delete.error';
import { PersonPosition } from '../person-position/entities/person-position.entity';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';

@Injectable()
export class MachineryTypeService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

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
        .createQueryBuilder('Machinerytype'),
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
    createMachineryType: CreateMachineryTypeInput,
  ): Promise<MachineryType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(MachineryType)
        .save(createMachineryType);
    });
  }

  async updateMachineryType(
    updateMachineryType: UpdateMachineryTypeInput,
  ): Promise<MachineryTypeDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const machinerytypeOnDB = await transactionManager
        .getRepository(MachineryType)
        .findOne({
          where: {
            id: updateMachineryType.id,
          },
        });

      reasign(updateMachineryType, machinerytypeOnDB, ['id']);

      return await transactionManager
        .getRepository(MachineryType)
        .save(machinerytypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: MachineryTypeDto[] = (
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
