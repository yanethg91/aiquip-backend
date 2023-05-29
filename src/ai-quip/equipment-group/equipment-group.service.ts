import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentGroupInput } from './dto/create-equipment-group.input';
import { UpdateEquipmentGroupInput } from './dto/update-equipment-group.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EquipmentGroupPaginationDtoOut } from './dto/pagination-equipment-group.dto';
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
        .createQueryBuilder('equipmentgroup'),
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
        .findOne({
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

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager
        .getRepository(EquipmentGroup)
        .find({
          where: {
            id: In(ids),
          },
        });
      await transactionManager
        .getRepository(EquipmentGroup)
        .softRemove(elements);
    });
  }
}
