import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { LegalPersonPaginationDtoOut } from './dto/pagination-legal-person.dto';
import { LegalPerson } from './entities/legal-person.entity';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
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
}
