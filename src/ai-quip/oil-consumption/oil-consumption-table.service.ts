import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { CreateOilConsumptionTableInput } from './dto/create-oil-consumption-table.input';
import { UpdateOilConsumptionTableInput } from './dto/update-oil-consumption-table.input';
import { SaveRangesInput } from './dto/save-ranges.input';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { OilConsumptionTablePaginationDtoOut } from './dto/paginate-oil-consumption-table.dto';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilConsumptionTableService extends CrudServiceBase<OilConsumptionTable> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(OilConsumptionTable));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<OilConsumptionTablePaginationDtoOut> {
    const { skip, take, searchFields, sortField, orSearchFields, select, reports } =
      paginate;
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection
        .getRepository(OilConsumptionTable)
        .createQueryBuilder('oct'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (tm) => {
      return await tm.getRepository(OilConsumptionTable).findOne({
        where: { id },
        relations: ['ranges'],
      });
    });
  }

  async create(
    input: CreateOilConsumptionTableInput,
  ): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (tm) => {
      return await tm.getRepository(OilConsumptionTable).save(input);
    });
  }

  async update(
    input: UpdateOilConsumptionTableInput,
  ): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (tm) => {
      const entity = await tm
        .getRepository(OilConsumptionTable)
        .findOneOrFail({ where: { id: input.id } });
      reasign(input, entity, ['id']);
      return await tm.getRepository(OilConsumptionTable).save(entity);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(OilConsumptionTable)
      .delete(leftId.map((d) => d.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }

  /**
   * Guarda todos los rangos de una tabla.
   * Estrategia: elimina los existentes y crea los nuevos.
   */
  async saveRanges(input: SaveRangesInput): Promise<OilConsumptionTable> {
    return await this.connection.transaction(async (tm) => {
      const table = await tm
        .getRepository(OilConsumptionTable)
        .findOneOrFail({
          where: { id: input.tableId },
          relations: ['ranges'],
        });

      if (input.initialPower !== undefined) table.initialPower = input.initialPower;
      if (input.powerRange !== undefined) table.powerRange = input.powerRange;
      await tm.getRepository(OilConsumptionTable).save(table);

      // Eliminar rangos existentes
      await tm.getRepository(OilConsumptionRange).delete({
        consumptionTableId: input.tableId,
      });

      // Crear nuevos rangos
      if (input.ranges?.length) {
        const ranges = input.ranges.map((r) => {
          const range = new OilConsumptionRange();
          range.consumptionTableId = input.tableId;
          range.powerInferior = r.powerInferior;
          range.powerSuperior = r.powerSuperior;
          range.consumptionValue = r.consumptionValue;
          return range;
        });
        await tm.getRepository(OilConsumptionRange).save(ranges);
      }

      return tm.getRepository(OilConsumptionTable).findOne({
        where: { id: input.tableId },
        relations: ['ranges'],
      });
    });
  }
}
