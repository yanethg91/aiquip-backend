import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { GreaseType } from './entities/grease-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { GreaseTypePaginationDtoOut } from './dto/pagination-grease-type.dto';
import { CreateGreaseTypeInput } from './dto/create-grease-type.input';
import { UpdateGreaseTypeInput } from './dto/update-grease-type.input';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class GreaseTypeService extends CrudServiceBase<GreaseType> {
  constructor(@Inject(DATA_CONNECTION) private conecction: DataSource) {
    super(conecction.getRepository(GreaseType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<GreaseTypePaginationDtoOut> {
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
        .getRepository(GreaseType)
        .createQueryBuilder('grease-type'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<GreaseType> {
    return await this.conecction.transaction(async (tm) => {
      return await tm.getRepository(GreaseType).findOne({ where: { id } });
    });
  }

  async createGreaseType(input: CreateGreaseTypeInput): Promise<GreaseType> {
    return await this.conecction.transaction(async (tm) => {
      return await tm.getRepository(GreaseType).save(input);
    });
  }

  async updateGreaseType(input: UpdateGreaseTypeInput): Promise<GreaseType> {
    return await this.conecction.transaction(async (tm) => {
      const onDB = await tm
        .getRepository(GreaseType)
        .findOneOrFail({ where: { id: input.id } });
      reasign(input, onDB, ['id']);
      return await tm.getRepository(GreaseType).save(onDB);
    });
  }

  async removeGreaseType(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.conecction
      .getRepository(GreaseType)
      .delete(leftId.map((d) => d.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
