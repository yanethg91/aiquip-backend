import { Inject, Injectable } from '@nestjs/common';
import { CreateOperationInput } from './dto/create-operation.input';
import { UpdateOperationInput } from './dto/update-operation.input';
import { Operation } from './entities/operation.entity';
import { DataSource } from 'typeorm';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { reasign } from 'src/config/util/algorithm/reasign';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';

@Injectable()
export class OperationService extends CrudServiceBase<Operation> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Operation));
  }

  async create(createOperationInput: CreateOperationInput) {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Operation)
        .save(createOperationInput);
    });
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<OperationPaginationDtoOut> {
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
      this.connection.getRepository(Operation).createQueryBuilder('operation'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string) {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Operation).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async update(id: string, updateOperationInput: UpdateOperationInput) {
    return await this.connection.transaction(async (transactionManager) => {
      const operationOnDB = await transactionManager
        .getRepository(Operation)
        .findOneOrFail({
          where: {
            id: updateOperationInput.id,
          },
        });

      reasign(updateOperationInput, operationOnDB, ['id']);

      return await transactionManager
        .getRepository(Operation)
        .save(operationOnDB);
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: Operation[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, ['classifier']);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(Operation)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
