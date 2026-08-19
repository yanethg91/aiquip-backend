import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { FuelConsumption } from './entities/fuel-consumption.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { FuelConsumptionPaginationDtoOut } from './dto/pagination-fuel-consumption.dto';
import { CreateFuelConsumptionInput } from './dto/create-fuel-consumption.input';
import { UpdateFuelConsumptionInput } from './dto/update-fuel-consumption.input';
import { EquipmentType } from '../equipment-type/entities/equipment-type.entity';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class FuelConsumptionService extends CrudServiceBase<FuelConsumption> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(FuelConsumption));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<FuelConsumptionPaginationDtoOut> {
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
        .getRepository(FuelConsumption)
        .createQueryBuilder('fuelConsumption')
        .leftJoinAndSelect('fuelConsumption.equipmentType', 'equipmentType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createFuelConsumption(
    input: CreateFuelConsumptionInput,
  ): Promise<FuelConsumption> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentType = await transactionManager
        .getRepository(EquipmentType)
        .findOneOrFail({
          where: { id: input.equipmentTypeId },
        });

      const fc = new FuelConsumption();
      fc.description = input.description;
      fc.equipmentType = equipmentType;
      fc.consumptionValue = input.consumptionValue;

      return await transactionManager.getRepository(FuelConsumption).save(fc);
    });
  }

  async updateFuelConsumption(
    input: UpdateFuelConsumptionInput,
  ): Promise<FuelConsumption> {
    return await this.connection.transaction(async (transactionManager) => {
      const fc = await transactionManager
        .getRepository(FuelConsumption)
        .findOneOrFail({
          where: { id: input.id },
          relations: ['equipmentType'],
        });

      if (input.equipmentTypeId) {
        const equipmentType = await transactionManager
          .getRepository(EquipmentType)
          .findOneOrFail({
            where: { id: input.equipmentTypeId },
          });
        fc.equipmentType = equipmentType;
      }

      reasign(input, fc, ['id', 'equipmentTypeId']);

      return await transactionManager.getRepository(FuelConsumption).save(fc);
    });
  }

  async removeFuelConsumption(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: FuelConsumption[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(FuelConsumption)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
