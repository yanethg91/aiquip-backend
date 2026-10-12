import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Insumo } from './entities/insumo.entity';
import { InsumoPrice } from './entities/insumo-price.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { InsumoPaginationDtoOut } from './dto/pagination-insumo.dto';
import { CreateInsumoPriceInput } from './dto/create-insumo-price.input';
import { UpdateInsumoInput } from './dto/update-insumo.input';
import { CreateInsumosBatchInput } from './dto/create-insumos-batch.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class InsumoService extends CrudServiceBase<Insumo> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Insumo));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<InsumoPaginationDtoOut> {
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
        .getRepository(Insumo)
        .createQueryBuilder('insumo')
        .leftJoinAndSelect('insumo.prices', 'price', 'price.isCurrent = true'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createInsumosFromNomenclators(
    input: CreateInsumosBatchInput,
  ): Promise<Insumo[]> {
    return await this.connection.transaction(async (transactionManager) => {
      const created: Insumo[] = [];
      for (const item of input.items) {
        const insumo = new Insumo();
        insumo.description = item.description;
        insumo.classification = item.classification;
        insumo.prices = [];
        const newInsumo = await transactionManager
          .getRepository(Insumo)
          .save(insumo);
        created.push(newInsumo);

        // Si viene precio inicial, crear precio asociado
        if (item.price !== null && item.price > 0 && item.startDate) {
          const newPrice = new InsumoPrice();
          newPrice.insumo = newInsumo;
          newPrice.price = item.price;
          newPrice.startDate = item.startDate;
          newPrice.isCurrent = true;
          await transactionManager.getRepository(InsumoPrice).save(newPrice);
        }
      }
      return created;
    });
  }

  async updateInsumo(input: UpdateInsumoInput): Promise<Insumo> {
    return await this.connection.transaction(async (transactionManager) => {
      const insumo = await transactionManager
        .getRepository(Insumo)
        .findOneOrFail({ where: { id: input.id } });

      reasign(input, insumo, ['id']);

      return await transactionManager.getRepository(Insumo).save(insumo);
    });
  }

  async removeInsumo(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Insumo[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Insumo)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }

  async addPrice(input: CreateInsumoPriceInput): Promise<InsumoPrice> {
    return await this.connection.transaction(async (transactionManager) => {
      // Desactivar precio vigente anterior
      await transactionManager
        .getRepository(InsumoPrice)
        .update(
          { insumo: { id: input.insumoId }, isCurrent: true },
          { isCurrent: false },
        );

      const insumo = await transactionManager
        .getRepository(Insumo)
        .findOneOrFail({ where: { id: input.insumoId } });

      const newPrice = new InsumoPrice();
      newPrice.insumo = insumo;
      newPrice.price = input.price;
      newPrice.startDate = input.startDate;
      newPrice.isCurrent = true;

      return await transactionManager.getRepository(InsumoPrice).save(newPrice);
    });
  }

  async removePrice(id: string): Promise<boolean> {
    const price = await this.connection
      .getRepository(InsumoPrice)
      .findOne({ where: { id }, relations: ['insumo'] });

    if (price) {
      const insumoId = price.insumo.id;
      const wasCurrent = price.isCurrent;

      await this.connection.getRepository(InsumoPrice).delete(id);

      // Si era el vigente, activar el más reciente
      if (wasCurrent) {
        const latest = await this.connection
          .getRepository(InsumoPrice)
          .createQueryBuilder('p')
          .where('p.insumo_id = :insumoId', { insumoId })
          .orderBy('p.start_date', 'DESC')
          .getOne();

        if (latest) {
          latest.isCurrent = true;
          await this.connection.getRepository(InsumoPrice).save(latest);
        }
      }
    }

    return true;
  }

  async getPrices(insumoId: string): Promise<InsumoPrice[]> {
    return await this.connection.getRepository(InsumoPrice).find({
      where: { insumo: { id: insumoId } },
      order: { startDate: 'DESC' },
    });
  }
}
