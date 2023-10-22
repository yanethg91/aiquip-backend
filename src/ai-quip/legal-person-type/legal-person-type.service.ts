import { Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonTypeInput } from './dto/create-legal-person-type.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { LegalPersonTypePaginationDtoOut } from './dto/pagination-legal-person-type.dto';
import { LegalPersonType } from './entities/legal-person-type.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';

@Injectable()
export class LegalPersonTypeService extends CrudServiceBase<LegalPersonType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(LegalPersonType));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<LegalPersonTypePaginationDtoOut> {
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
        .getRepository(LegalPersonType)
        .createQueryBuilder('legalPersonType'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createLegalPersonType(
    createLegalPersonType: CreateLegalPersonTypeInput,
  ): Promise<LegalPersonType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(LegalPersonType)
        .save(createLegalPersonType);
    });
  }
}
