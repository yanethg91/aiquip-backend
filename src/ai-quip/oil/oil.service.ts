import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Oil } from './entities/oil.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { OilPaginationDtoOut } from './dto/pagination-oil.dto';
import { CreateOilInput } from './dto/create-oil.input';
import { UpdateOilInput } from './dto/update-oil.input';
import { OilType } from '../oil-type/entities/oil-type.entity';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilService extends CrudServiceBase<Oil> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(Oil));
  }

  async findAllPagination(paginate: PaginateDTO): Promise<OilPaginationDtoOut> {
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
        .getRepository(Oil)
        .createQueryBuilder('oil')
        .leftJoinAndSelect('oil.oilType', 'oilType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Oil> {
    return await this.conecction.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Oil).findOne({
        where: { id },
        relations: ['oilType'],
      });
    });
  }

  async createOil(createOil: CreateOilInput): Promise<Oil> {
    return await this.conecction.transaction(async (transactionManager) => {
      const oilType = await transactionManager
        .getRepository(OilType)
        .findOneOrFail({
          where: { id: createOil.oilTypeId },
        });

      const oil = new Oil();
      oil.name = createOil.name;
      oil.applicationType = createOil.applicationType;
      oil.oilType = oilType;
      oil.description = createOil.description;
      oil.manufacturer = createOil.manufacturer;
      oil.partNumber = createOil.partNumber;
      oil.viscosityGrade = createOil.viscosityGrade;

      return await transactionManager.getRepository(Oil).save(oil);
    });
  }

  async updateOil(updateOil: UpdateOilInput): Promise<Oil> {
    return await this.conecction.transaction(async (transactionManager) => {
      const oilOnDB = await transactionManager
        .getRepository(Oil)
        .findOneOrFail({
          where: { id: updateOil.id },
          relations: ['oilType'],
        });

      if (updateOil.oilTypeId) {
        const oilType = await transactionManager
          .getRepository(OilType)
          .findOneOrFail({
            where: { id: updateOil.oilTypeId },
          });
        oilOnDB.oilType = oilType;
      }

      reasign(updateOil, oilOnDB, ['id', 'oilTypeId']);

      return await transactionManager.getRepository(Oil).save(oilOnDB);
    });
  }

  async removeOil(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: Oil[] = await this.findByIds(ids, true);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.conecction
      .getRepository(Oil)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
