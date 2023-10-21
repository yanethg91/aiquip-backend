import { Inject, Injectable } from '@nestjs/common';
import { CreateUomSystemInput } from './dto/create-uom-system.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { UomSystemPaginationDtoOut } from './dto/pagination-uom-system.dto';
import { UomSystem } from './entities/uom-system.entity';

@Injectable()
export class UomSystemService extends CrudServiceBase<UomSystem> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(UomSystem));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<UomSystemPaginationDtoOut> {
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
      this.connection.getRepository(UomSystem).createQueryBuilder('uomsystem'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<UomSystem> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(UomSystem).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async getOneUomSystem(id: string): Promise<UomSystem> {
    const uomsys = await this.connection.getRepository(UomSystem).findOne({
      where: {
        id: id,
      },
    });
    return uomsys;
  }

  async createUomSystem(
    createUomSystem: CreateUomSystemInput,
  ): Promise<UomSystem> {
    console.log(createUomSystem);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(UomSystem)
        .save(createUomSystem);
    });
  }
}
