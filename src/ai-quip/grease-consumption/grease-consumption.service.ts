import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { GreaseConsumption } from './entities/grease-consumption.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { GreaseConsumptionPaginationDtoOut } from './dto/pagination-grease-consumption.dto';
import { CreateGreaseConsumptionInput } from './dto/create-grease-consumption.input';
import { UpdateGreaseConsumptionInput } from './dto/update-grease-consumption.input';
import { EquipmentType } from '../equipment-type/entities/equipment-type.entity';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class GreaseConsumptionService extends CrudServiceBase<GreaseConsumption> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(GreaseConsumption));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<GreaseConsumptionPaginationDtoOut> {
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
        .getRepository(GreaseConsumption)
        .createQueryBuilder('greaseConsumption')
        .leftJoinAndSelect('greaseConsumption.equipmentType', 'equipmentType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createGreaseConsumption(
    input: CreateGreaseConsumptionInput,
  ): Promise<GreaseConsumption> {
    return await this.connection.transaction(async (transactionManager) => {
      const equipmentType = await transactionManager
        .getRepository(EquipmentType)
        .findOneOrFail({
          where: { id: input.equipmentTypeId },
        });

      const gc = new GreaseConsumption();
      gc.equipmentType = equipmentType;
      gc.consumptionUnder100 = input.consumptionUnder100;
      gc.consumption100to150 = input.consumption100to150;
      gc.consumption150to200 = input.consumption150to200;
      gc.consumptionOver200 = input.consumptionOver200;

      return await transactionManager
        .getRepository(GreaseConsumption)
        .save(gc);
    });
  }

  async updateGreaseConsumption(
    input: UpdateGreaseConsumptionInput,
  ): Promise<GreaseConsumption> {
    return await this.connection.transaction(async (transactionManager) => {
      const gc = await transactionManager
        .getRepository(GreaseConsumption)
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
        gc.equipmentType = equipmentType;
      }

      reasign(input, gc, ['id', 'equipmentTypeId']);

      return await transactionManager
        .getRepository(GreaseConsumption)
        .save(gc);
    });
  }

  async removeGreaseConsumption(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: GreaseConsumption[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(GreaseConsumption)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
