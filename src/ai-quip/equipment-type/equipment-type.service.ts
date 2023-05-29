import { Inject, Injectable } from '@nestjs/common';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { reasign } from 'src/config/util/algorithm/reasign';
import { DataSource, In } from 'typeorm';
import { EquipmentTypePaginationDtoOut } from './dto/pagination-equipment-type.dto';
import { EquipmentType } from './entities/equipment-type.entity';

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
        .createQueryBuilder('equipmenttype'),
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
  ): Promise<EquipmentType> {
    console.log(createEquipmentType);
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
        .findOne({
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

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager
        .getRepository(EquipmentType)
        .find({
          where: {
            id: In(ids),
          },
        });
      await transactionManager
        .getRepository(EquipmentType)
        .softRemove(elements);
    });
  }
}
