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
} from '@ai-package/nest-common';
import { OperationPaginationDtoOut } from './dto/pagination-operation.dto';

@Injectable()
export class OperationService extends CrudServiceBase<Operation> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Operation));
  }

  async create(createOperationInput: CreateOperationInput): Promise<Operation> {
    const existingOperation = await this.connection
      .getRepository(Operation)
      .findOneOrFail({ where: { name: createOperationInput.name } });

    if (existingOperation) {
      throw new Error('Operation with this name already exists');
    }

    return await this.connection
      .getRepository(Operation)
      .save(createOperationInput);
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
    return await this.connection.getRepository(Operation).findOneOrFail({
      where: {
        id: id,
      },
    });
  }

  async update(updateOperationInput: UpdateOperationInput): Promise<Operation> {
    const existingOperation = await this.connection
      .getRepository(Operation)
      .findOneOrFail({ where: { name: updateOperationInput.name } });

    if (existingOperation && existingOperation.id !== updateOperationInput.id) {
      throw new Error('Operation with this name already exists');
    }

    return await this.connection
      .getRepository(Operation)
      .save(updateOperationInput);
  }

  async remove(ids: string[]): Promise<boolean> {
    // ValidatorsCustom.emptyArray(ids);
    //
    // let leftId: Operation[] = await this.findByIds(ids, true);
    //
    // leftId = this.excludeWithRelations(leftId, ['classifier']);
    //
    // ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    //
    // await this.connection
    //   .getRepository(Operation)
    //   .delete(leftId.map((data) => data.id));
    //
    // ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    // TODO: Incluir validaciones de solo eliminar si no se utilizan en otro campo
    await this.connection.getRepository(Operation).delete(ids);

    return true;
  }
}
