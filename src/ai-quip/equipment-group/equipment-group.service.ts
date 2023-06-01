import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentGroupInput } from './dto/create-equipment-group.input';
import { UpdateEquipmentGroupInput } from './dto/update-equipment-group.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EquipmentGroupPaginationDtoOut } from './dto/pagination-equipment-group.dto';
import { EquipmentGroup } from './entities/equipment-group.entity';
import { BrandDto } from '../brand/dto/brand.dto';
import { Brand } from '../brand/entities/brand.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { EquipmentGroupDto } from './dto/equipment-group.dto';

@Injectable()
export class EquipmentGroupService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EquipmentGroupPaginationDtoOut> {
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
        .getRepository(EquipmentGroup)
        .createQueryBuilder('equipmentGroup'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EquipmentGroup> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentGroup)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createEquipmentGroup(
    createEquipmentGroup: CreateEquipmentGroupInput,
  ): Promise<EquipmentGroup> {
    console.log(createEquipmentGroup);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentGroup)
        .save(createEquipmentGroup);
    });
  }

  async updateEquipmentGroup(
    updateEquipmentGroup: UpdateEquipmentGroupInput,
  ): Promise<EquipmentGroup> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentgroupOnDB = await transactionManager
        .getRepository(EquipmentGroup)
        .findOneOrFail({
          where: {
            id: updateEquipmentGroup.id,
          },
        });

      reasign(updateEquipmentGroup, equipmentgroupOnDB, ['id']);

      return await transactionManager
        .getRepository(EquipmentGroup)
        .save(equipmentgroupOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: EquipmentGroupDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'equipmentGroup.id',
            values: ids,
            operation: AllowedOperation.in,
          },
        ],
        select: [
          {
            key: 'equipmentGroup.equipmentTypes',
            alias: 'equipmentTypes',
          },
        ],
      })
    ).items;

    let hasRelations = false;

    leftId = leftId.filter((data) => {
      if (data.equipmentTypes.length > 0) {
        hasRelations = true;
      }
      return data.equipmentTypes.length < 1;
    });

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager
            .getRepository(EquipmentGroup)
            .softRemove(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos. ${
          hasRelations ? 'Algunos elementos poseen relaciones' : ''
        }`,
      );
    }
    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(`Error del servidor al eliminar`);
    }
    return true;
  }
}
