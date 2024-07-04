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
  reasign,
} from '@ai-package/nest-common';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';

@Injectable()
export class OperationService extends CrudServiceBase<Operation> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Operation));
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

  async findOne(id: string): Promise<Operation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Operation).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createOperation(
    createOperation: CreateOperationInput,
  ): Promise<Operation> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Operation)
        .save(createOperation);
    });
  }

  async updateOperation(
    updateOperation: UpdateOperationInput,
  ): Promise<Operation> {
    return await this.connection.transaction(async (transactionManager) => {
      const operationOnDB = await transactionManager
        .getRepository(Operation)
        .findOne({
          where: {
            id: updateOperation.id,
          },
        });

      reasign(updateOperation, operationOnDB, ['id']);

      return await transactionManager
        .getRepository(Operation)
        .save(operationOnDB);
    });
  }

  async removeOperation(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: Operation[] = await this.findByIds(ids, true);
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(Operation)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
