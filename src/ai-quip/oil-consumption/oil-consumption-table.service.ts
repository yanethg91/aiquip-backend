import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { OilConsumptionTablePaginationDtoOut } from './dto/pagination-oil-consumption-table.dto';
import { CreateOilConsumptionTableInput } from './dto/create-oil-consumption-table.input';
import { UpdateOilConsumptionTableInput } from './dto/update-oil-consumption-table.input';
import { OilConsumptionRangeInput } from './dto/oil-consumption-range-input.dto';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilConsumptionTableService extends CrudServiceBase<OilConsumptionTable> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(OilConsumptionTable));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<OilConsumptionTablePaginationDtoOut> {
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
        .getRepository(OilConsumptionTable)
        .createQueryBuilder('table')
        .leftJoinAndSelect('table.ranges', 'range'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createOilConsumptionTable(
    input: CreateOilConsumptionTableInput,
  ): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (transactionManager) => {
      const table = new OilConsumptionTable();
      table.name = input.name;
      table.type = input.type;
      table.ranges = [];
      return await transactionManager
        .getRepository(OilConsumptionTable)
        .save(table);
    });
  }

  async updateOilConsumptionTable(
    input: UpdateOilConsumptionTableInput,
  ): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (transactionManager) => {
      const table = await transactionManager
        .getRepository(OilConsumptionTable)
        .findOneOrFail({
          where: { id: input.id },
          relations: ['ranges'],
        });

      reasign(input, table, ['id']);

      return await transactionManager
        .getRepository(OilConsumptionTable)
        .save(table);
    });
  }

  async removeOilConsumptionTable(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: OilConsumptionTable[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    // Cascade elimina los rangos automáticamente (onDelete: 'CASCADE')
    await this.connection
      .getRepository(OilConsumptionTable)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }

  async saveOilConsumptionRanges(
    tableId: string,
    ranges: OilConsumptionRangeInput[],
  ): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (transactionManager) => {
      const table = await transactionManager
        .getRepository(OilConsumptionTable)
        .findOneOrFail({
          where: { id: tableId },
          relations: ['ranges'],
        });

      // Obtener IDs de los rangos que vienen del frontend
      const incomingIds = ranges
        .filter((r) => r.id)
        .map((r) => r.id);

      // Eliminar rangos que ya no están en el array
      const toDelete = table.ranges.filter(
        (existing) => !incomingIds.includes(existing.id),
      );
      if (toDelete.length > 0) {
        await transactionManager
          .getRepository(OilConsumptionRange)
          .delete(toDelete.map((r) => r.id));
      }

      // Crear o actualizar rangos
      const savedRanges: OilConsumptionRange[] = [];
      for (const rangeInput of ranges) {
        if (rangeInput.id) {
          // Actualizar existente
          const existing = table.ranges.find((r) => r.id === rangeInput.id);
          if (existing) {
            existing.powerInferior = rangeInput.powerInferior;
            existing.powerSuperior = rangeInput.powerSuperior;
            existing.consumptionValue = rangeInput.consumptionValue;
            savedRanges.push(
              await transactionManager
                .getRepository(OilConsumptionRange)
                .save(existing),
            );
          }
        } else {
          // Crear nuevo
          const newRange = new OilConsumptionRange();
          newRange.consumptionTable = table;
          newRange.powerInferior = rangeInput.powerInferior;
          newRange.powerSuperior = rangeInput.powerSuperior;
          newRange.consumptionValue = rangeInput.consumptionValue;
          savedRanges.push(
            await transactionManager
              .getRepository(OilConsumptionRange)
              .save(newRange),
          );
        }
      }

      table.ranges = savedRanges;
      return table;
    });
  }
}
