import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Fuel } from './entities/fuel.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { FuelPaginationDtoOut } from './dto/pagination-fuel.dto';
import { CreateFuelInput } from './dto/create-fuel.input';
import { UpdateFuelInput } from './dto/update-fuel.input';
import { FuelType } from '../fuel-type/entities/fuel-type.entity';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class FuelService extends CrudServiceBase<Fuel> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(Fuel));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<FuelPaginationDtoOut> {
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
      this.conecction
        .getRepository(Fuel)
        .createQueryBuilder('fuel')
        .leftJoinAndSelect('fuel.fuelType', 'fuelType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Fuel> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Fuel).findOne({
        where: { id },
        relations: ['fuelType'],
      });
    });
  }

  async createFuel(createFuel: CreateFuelInput): Promise<Fuel> {
    return await this.conecction.transaction(async (transactionManager) => {
      const fuelType = await transactionManager
        .getRepository(FuelType)
        .findOneOrFail({
          where: { id: createFuel.fuelTypeId },
        });

      const fuel = new Fuel();
      fuel.name = createFuel.name;
      fuel.fuelType = fuelType;
      fuel.description = createFuel.description;
      fuel.octaneRating = createFuel.octaneRating;

      return await transactionManager.getRepository(Fuel).save(fuel);
    });
  }

  async updateFuel(updateFuel: UpdateFuelInput): Promise<Fuel> {
    return await this.conecction.transaction(async (transactionManager) => {
      const fuelOnDB = await transactionManager
        .getRepository(Fuel)
        .findOneOrFail({
          where: { id: updateFuel.id },
          relations: ['fuelType'],
        });

      if (updateFuel.fuelTypeId) {
        const fuelType = await transactionManager
          .getRepository(FuelType)
          .findOneOrFail({
            where: { id: updateFuel.fuelTypeId },
          });
        fuelOnDB.fuelType = fuelType;
      }

      reasign(updateFuel, fuelOnDB, ['id', 'fuelTypeId']);

      return await transactionManager.getRepository(Fuel).save(fuelOnDB);
    });
  }

  async removeFuel(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Fuel[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.conecction
      .getRepository(Fuel)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
