import { Inject, Injectable } from '@nestjs/common';
import { CreatePersonPositionInput } from './dto/create-person-position.input';
import { UpdatePersonPositionInput } from './dto/update-person-position.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { PersonPositionPaginationDtoOut } from './dto/pagination-person-position.dto';
import { Pagination } from 'src/config/pagination/pagination';
import { PersonPosition } from './entities/person-position.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';

@Injectable()
export class PersonPositionService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<PersonPositionPaginationDtoOut> {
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
        .getRepository(PersonPosition)
        .createQueryBuilder('personposition'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<PersonPosition> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(PersonPosition)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  async createPersonPosition(
    createPersonPosition: CreatePersonPositionInput,
  ): Promise<PersonPosition> {
    console.log(createPersonPosition);
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(PersonPosition)
        .save(createPersonPosition);
    });
  }

  async updatePersonPosition(
    updatePersonPosition: UpdatePersonPositionInput,
  ): Promise<PersonPosition> {
    return await this.connection.transaction(async (transactionManager) => {
      const personpositionOnDB = await transactionManager
        .getRepository(PersonPosition)
        .findOne({
          where: {
            id: updatePersonPosition.id,
          },
        });

      reasign(updatePersonPosition, personpositionOnDB, ['id']);

      return await transactionManager
        .getRepository(PersonPosition)
        .save(personpositionOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    ValidatorsCustom.emptyArray(ids);
    await this.connection.transaction(async (transactionManager) => {
      const elements = await transactionManager
        .getRepository(PersonPosition)
        .find({
          where: {
            id: In(ids),
          },
        });
      await transactionManager
        .getRepository(PersonPosition)
        .softRemove(elements);
    });
  }
}
