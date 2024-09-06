import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { UpdateLegalPersonInput } from './dto/update-legal-person.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { LegalPerson } from './entities/legal-person.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { LegalPersonDto } from './dto/legal-person.dto';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';

@Injectable()
export class LegalPersonService extends CrudServiceBase<LegalPerson> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(LegalPerson));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<LegalPersonPaginationDtoOut> {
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
        .getRepository(LegalPerson)
        .createQueryBuilder('legalPerson'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createLegalPerson(
    createLegalPerson: CreateLegalPersonInput,
  ): Promise<LegalPerson> {
    try {
      let legalParent: LegalPerson = undefined;

      if (createLegalPerson.legalParent) {
        legalParent = await this.connection
          .getRepository(LegalPerson)
          .findOneOrFail({
            where: {
              id: (createLegalPerson.legalParent as { id: string }).id,
            },
          });
      }
      return await this.connection.transaction(async (transactionManager) => {
        if (legalParent) {
          createLegalPerson.legalParent = legalParent;
        }

        return await transactionManager
          .getRepository(LegalPerson)
          .save(createLegalPerson);
      });
    } catch (e) {
      throw new HttpException(
        'There was an error creating the legal person',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async updateLegalPerson(
    updateLegalPerson: UpdateLegalPersonInput,
  ): Promise<LegalPersonDto> {
    try {
      let legalParent: LegalPerson = undefined;

      if (updateLegalPerson.legalParent) {
        legalParent = await this.connection
          .getRepository(LegalPerson)
          .findOneOrFail({
            where: {
              id: (updateLegalPerson.legalParent as { id: string }).id,
            },
          });
      }
      return await this.connection.transaction(async (transactionManager) => {
        const legalPersonOnDB = await transactionManager
          .getRepository(LegalPerson)
          .findOne({
            where: {
              id: updateLegalPerson.id,
            },
          });

        reasign(updateLegalPerson, legalPersonOnDB, ['id']);

        if (legalParent) {
          updateLegalPerson.legalParent = legalParent;
        }

        return await transactionManager
          .getRepository(LegalPerson)
          .save(legalPersonOnDB);
      });
    } catch (e) {
      throw new HttpException(
        'There was an error creating the legal person',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: LegalPerson[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, [
      'attendedByChildren',
      'legalChildren',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(LegalPerson)
      .softDelete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
  }

  getAllDescendants(legalPerson: LegalPerson) {
    const descendants: LegalPerson[] = [];
    if (!legalPerson) {
      return descendants;
    }

    descendants.push(legalPerson);
    if (legalPerson.legalChildren) {
      for (const child of legalPerson.legalChildren) {
        descendants.push(...this.getAllDescendants(child));
      }
    }

    return descendants;
  }
}
