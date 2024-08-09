import { Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonRegistryInput } from './dto/create-legal-person-registry.input';
import { UpdateLegalPersonRegistryInput } from './dto/update-legal-person-registry.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import { LegalPersonRegistryPaginationDtoOut } from './dto/pagination-legal-person-registry.dto';
import { LegalPersonRegistry } from './entities/legal-person-registry.entity';
import { LegalPersonRegistryDto } from './dto/legal-person-registry.dto';
import { reasign } from 'src/config/util/algorithm/reasign';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { LegalPersonType } from '../legal-person-type/entities/legal-person-type.entity';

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

  async updateLegalPersonRegistry(
    updateLegalPersonRegistry: UpdateLegalPersonRegistryInput,
  ): Promise<LegalPersonRegistryDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const legalPersonRegistryOnDB = await transactionManager
        .getRepository(LegalPersonRegistry)
        .findOne({
          where: {
            id: updateLegalPersonRegistry.id,
          },
        });

      reasign(updateLegalPersonRegistry, legalPersonRegistryOnDB, ['id']);

      return await transactionManager
        .getRepository(LegalPersonRegistry)
        .save(legalPersonRegistryOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: LegalPersonRegistry[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['legalPerson']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(LegalPersonRegistry)
      .softDelete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
  }
}
