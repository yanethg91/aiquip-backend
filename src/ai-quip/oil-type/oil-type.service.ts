import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { OilType } from './entities/oil-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { OilTypePaginationDtoOut } from './dto/pagination-oil-type.dto';
import { CreateOilTypeInput } from './dto/create-oil-type.input';
import { UpdateOilTypeInput } from './dto/update-oil-type.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class OilTypeService extends CrudServiceBase<OilType> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(OilType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<OilTypePaginationDtoOut> {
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
      this.conecction.getRepository(OilType).createQueryBuilder('oil-type'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<OilType> {
    return await this.conecction.transaction(async (tm) => {
      return await tm.getRepository(OilType).findOne({ where: { id } });
    });
  }

  async createOilType(input: CreateOilTypeInput): Promise<OilType> {
    return await this.conecction.transaction(async (tm) => {
      return await tm.getRepository(OilType).save(input);
    });
  }

  async updateOilType(input: UpdateOilTypeInput): Promise<OilType> {
    return await this.conecction.transaction(async (tm) => {
      const onDB = await tm
        .getRepository(OilType)
        .findOneOrFail({ where: { id: input.id } });
      reasign(input, onDB, ['id']);
      return await tm.getRepository(OilType).save(onDB);
    });
  }

  async removeOilType(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.conecction
      .getRepository(OilType)
      .delete(leftId.map((d) => d.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
