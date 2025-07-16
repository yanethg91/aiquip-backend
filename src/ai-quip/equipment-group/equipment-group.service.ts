import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { ValidatorsCustom } from '../../common/validators/validators.custom';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { reasign } from '../../config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { CreateEquipmentGroupInput } from './dto/create-equipment-group.input';
import { EquipmentGroupDto } from './dto/equipment-group.dto';
import { EquipmentGroupPaginationDtoOut } from './dto/pagination-equipment-group.dto';
import { UpdateEquipmentGroupInput } from './dto/update-equipment-group.input';
import { EquipmentGroup } from './entities/equipment-group.entity';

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

    const leftId: EquipmentGroupDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'equipmentGroup.id',
            values: ids,
            operation: AllowedOperation.IN,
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

    const idForDelete = leftId
      .filter((data) => {
        if (data.equipmentTypes.length > 0) {
          hasRelations = true;
        }
        return data.equipmentTypes.length < 1;
      })
      .map((data) => data.id);

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager
            .getRepository(EquipmentGroup)
            .delete(idForDelete);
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
