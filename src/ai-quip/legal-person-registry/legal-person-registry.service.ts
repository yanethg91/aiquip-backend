import { Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonRegistryInput } from './dto/create-legal-person-registry.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import { LegalPersonRegistryPaginationDtoOut } from './dto/pagination-legal-person-registry.dto';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';

@Injectable()
export class LegalPersonRegistryService extends CrudServiceBase<LegalPersonRegistry> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(LegalPersonRegistry));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<LegalPersonRegistryPaginationDtoOut> {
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
        .getRepository(LegalPersonRegistry)
        .createQueryBuilder('legalPersonRegistry'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<LegalPersonRegistry> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(LegalPersonRegistry)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createLegalPersonRegistry(
    createLegalPersonRegistry: CreateLegalPersonRegistryInput,
  ): Promise<LegalPersonRegistry> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(LegalPersonRegistry)
        .save(createLegalPersonRegistry);
    });
  }
}
