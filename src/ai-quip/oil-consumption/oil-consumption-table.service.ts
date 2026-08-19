import { Inject, Injectable } from '@nestjs/common';
import { CrudServiceBase } from '@ai-package/nest-common';
import { OilConsumptionTable } from './entities/oil-consumption-table.entity';
import { OilConsumptionRange } from './entities/oil-consumption-range.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CreateOilConsumptionRangeInput } from './dto/create-oil-consumption-range.input';
import { UpdateOilConsumptionRangeInput } from './dto/update-oil-consumption-range.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilConsumptionTableService extends CrudServiceBase<OilConsumptionTable> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(OilConsumptionTable));
  }

  async getTables(): Promise<OilConsumptionTable[]> {
    return await this.connection.getRepository(OilConsumptionTable).find({
      relations: ['ranges'],
      order: { ranges: { powerInferior: 'ASC' } },
    });
  }

  async createRange(
    input: CreateOilConsumptionRangeInput,
  ): Promise<OilConsumptionRange> {
    return await this.connection.transaction(async (transactionManager) => {
      const table = await transactionManager
        .getRepository(OilConsumptionTable)
        .findOneOrFail({
          where: { id: input.oilConsumptionTableId },
        });

      const range = new OilConsumptionRange();
      range.consumptionTable = table;
      range.powerInferior = input.powerInferior;
      range.powerSuperior = input.powerSuperior;
      range.consumptionValue = input.consumptionValue;

      return await transactionManager
        .getRepository(OilConsumptionRange)
        .save(range);
    });
  }

  async updateRange(
    input: UpdateOilConsumptionRangeInput,
  ): Promise<OilConsumptionRange> {
    return await this.connection.transaction(async (transactionManager) => {
      const range = await transactionManager
        .getRepository(OilConsumptionRange)
        .findOneOrFail({
          where: { id: input.id },
        });

      reasign(input, range, ['id']);

      return await transactionManager
        .getRepository(OilConsumptionRange)
        .save(range);
    });
  }

  async removeRange(id: string): Promise<boolean> {
    await this.connection.getRepository(OilConsumptionRange).delete(id);
    return true;
  }
}
