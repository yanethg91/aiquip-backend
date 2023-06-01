import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EquipmentTypePaginationDtoOut } from './dto/pagination-equipment-type.dto';
import { EquipmentType } from './entities/equipment-type.entity';
import { BrandDto } from '../brand/dto/brand.dto';
import { Brand } from '../brand/entities/brand.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { EquipmentGroupDto } from '../equipment-group/dto/equipment-group.dto';
import { EquipmentTypeDto } from './dto/equipment-type.dto';

@Injectable()
export class EquipmentTypeService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EquipmentTypePaginationDtoOut> {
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
        .getRepository(EquipmentType)
        .createQueryBuilder('equipmentType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EquipmentType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentType)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createEquipmentType(
    createEquipmentType: CreateEquipmentTypeInput,
  ): Promise<EquipmentTypeDto> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentType)
        .save(createEquipmentType);
    });
  }

  async updateEquipmentType(
    updateEquipmentType: UpdateEquipmentTypeInput,
  ): Promise<EquipmentType> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmenttypeOnDB = await transactionManager
        .getRepository(EquipmentType)
        .findOneOrFail({
          where: {
            id: updateEquipmentType.id,
          },
        });

      reasign(updateEquipmentType, equipmenttypeOnDB, ['id']);

      return await transactionManager
        .getRepository(EquipmentType)
        .save(equipmenttypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: EquipmentTypeDto[] = (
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
            .getRepository(EquipmentType)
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
