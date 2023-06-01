import { Inject, Injectable } from '@nestjs/common';
import { CreatePersonPositionInput } from './dto/create-person-position.input';
import { UpdatePersonPositionInput } from './dto/update-person-position.input';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource, In } from 'typeorm';
import {
  AllowedOperation,
  PaginateDTO,
  Pagination,
} from '@ai-package/nestjs-common';
import { PersonPositionPaginationDtoOut } from './dto/pagination-person-position.dto';
import { PersonPosition } from './entities/person-position.entity';
import { reasign } from 'src/config/util/algorithm/reasign';
import { ValidatorsCustom } from 'src/common/validators/validators.custom';
import { ModelDto } from '../model/dto/model.dto';
import { Model } from '../model/entities/model.entity';
import { CantDeleteAllElements } from '../../common/error-handler/delete.error';
import { PersonPositionDto } from './dto/person-position.dto';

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
        .createQueryBuilder('personPosition'),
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
        .findOneOrFail({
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

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: PersonPositionDto[] = (
      await this.findAllPagination({
        skip: 0,
        take: -1,
        searchFields: [
          {
            field: 'id',
            values: ids,
            operation: AllowedOperation.in,
          },
        ],
      })
    ).items;

    try {
      leftId.length > 0 &&
        (await this.connection.transaction(async (transactionManager) => {
          await transactionManager
            .getRepository(PersonPosition)
            .softRemove(leftId);
        }));
    } catch (_) {
      throw new CantDeleteAllElements(`Error del servidor al borrar.`);
    }

    if (leftId.length < ids.length) {
      throw new CantDeleteAllElements(
        `No se pudieron borrar todos los elementos.`,
      );
    }
    return true;
  }
}
