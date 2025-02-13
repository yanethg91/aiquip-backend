import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource } from 'typeorm';
import { EquipmentTypePaginationDtoOut } from './dto/pagination-equipment-type.dto';
import { EquipmentType } from './entities/equipment-type.entity';
import { EquipmentTypeDto } from './dto/equipment-type.dto';
import { Country } from '../country/entities/country.entity';

@Injectable()
export class EquipmentTypeService extends CrudServiceBase<EquipmentType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(EquipmentType));
  }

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
          loadRelationIds: true,
        });

      reasign(updateEquipmentType, equipmenttypeOnDB, ['id']);

      return await transactionManager
        .getRepository(EquipmentType)
        .save(equipmenttypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: EquipmentType[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['classifier']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(EquipmentType)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  async getEquipmentTypeCodeByName(name: string): Promise<string> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentType = await transactionManager
        .getRepository(EquipmentType)
        .findOne({
          where: { name },
        });
      return equipmentType ? equipmentType.code : null;
    });
  }
}
