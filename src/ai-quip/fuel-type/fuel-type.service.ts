import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { FuelType } from './entities/fuel-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { FuelTypePaginationDtoOut } from './dto/pagination-fuel-type.dto';
import { CreateFuelTypeInput } from './dto/create-fuel-type.input';
import { UpdateFuelTypeInput } from './dto/update-fuel-type.input';
import { reasign } from '../../config/util/algorithm/reasign';
@Injectable()
export class FuelTypeService extends CrudServiceBase<FuelType> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(FuelType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<FuelTypePaginationDtoOut> {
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
      this.conecction.getRepository(FuelType).createQueryBuilder('fuel-type'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<FuelType> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(FuelType).findOne({
        where: {
          id: id,
        },
      });
    });
  }

  async createFuelType(createFuelType: CreateFuelTypeInput): Promise<FuelType> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(FuelType)
        .save(createFuelType);
    });
  }

  async updateFuelType(updateFuelType: UpdateFuelTypeInput): Promise<FuelType> {
    return await this.conecction.transaction(async (transactionManager) => {
      const fuelTypeOnDB = await transactionManager
        .getRepository(FuelType)
        .findOneOrFail({
          where: {
            id: updateFuelType.id,
          },
        });

      reasign(updateFuelType, fuelTypeOnDB, ['id']);

      return await transactionManager
        .getRepository(FuelType)
        .save(fuelTypeOnDB);
    });
  }

  async removeFuelType(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: FuelType[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.conecction
      .getRepository(FuelType)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
