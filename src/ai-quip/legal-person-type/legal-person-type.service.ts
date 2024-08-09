import { Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonTypeInput } from './dto/create-legal-person-type.input';
import { UpdateLegalPersonTypeInput } from './dto/update-legal-person-type.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import { LegalPersonTypePaginationDtoOut } from './dto/pagination-legal-person-type.dto';
import { LegalPersonType } from './entities/legal-person-type.entity';
import { LegalPersonTypeDto } from './dto/legal-person-type.dto';
import { reasign } from 'src/config/util/algorithm/reasign';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';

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

  async updateLegalPersonType(
    updateLegalPersonType: UpdateLegalPersonTypeInput,
  ): Promise<LegalPersonTypeDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const legalPersonTypeOnDB = await transactionManager
        .getRepository(LegalPersonType)
        .findOne({
          where: {
            id: updateLegalPersonType.id,
          },
        });

      reasign(updateLegalPersonType, legalPersonTypeOnDB, ['id']);

      return await transactionManager
        .getRepository(LegalPersonType)
        .save(legalPersonTypeOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: LegalPersonType[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['legalPeople']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(LegalPersonType)
      .softDelete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
  }
}
