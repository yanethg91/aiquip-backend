import { Inject, Injectable } from '@nestjs/common';
import { CreateTransferDowngradeTypeInput } from './dto/create-transfer-downgrade-type.input';
import { UpdateTransferDowngradeTypeInput } from './dto/update-transfer-downgrade-type.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { TransferDowngradeType } from './entities/transfer-downgrade-type.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { RequestForDowngradeState } from '../request-for-downgrade-state/entities/request-for-downgrade-state.entity';
import { reasign } from '../../config/util/algorithm/reasign';
import { TransferDowngradeTypePaginationDtoOut } from './dto/pagination-transfer-downgrade-type.dto';

@Injectable()
export class TransferDowngradeTypeService extends CrudServiceBase<TransferDowngradeType> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(TransferDowngradeType));
  }

  //FindAllPagination
  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<TransferDowngradeTypePaginationDtoOut> {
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
        .getRepository(TransferDowngradeType)
        .createQueryBuilder('transfer-downgrade-types'),
      orSearchFields,
      select,
      reports,
    );
  }

  //FindOne
  async findOne(id: string): Promise<TransferDowngradeType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TransferDowngradeType)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  //FindByName
  async findByName(name: string): Promise<TransferDowngradeType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TransferDowngradeType)
        .findOneOrFail({
          where: {
            name: name,
          },
        });
    });
  }

  //Create
  async createTransferDowngradeType(
    createTransferDowngradeTypeInput: CreateTransferDowngradeTypeInput,
  ): Promise<TransferDowngradeType> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(TransferDowngradeType)
        .save(createTransferDowngradeTypeInput);
    });
  }

  //Update
  async updateTransferDowngradeType(
    updateTransferDowngradeTypeInput: UpdateTransferDowngradeTypeInput,
  ): Promise<TransferDowngradeType> {
    return await this.connection.transaction(async (transactionManager) => {
      const transferDowngradeTypeOnDB = await transactionManager
        .getRepository(TransferDowngradeType)
        .findOneOrFail({
          where: {
            id: updateTransferDowngradeTypeInput.id,
          },
        });

      reasign(updateTransferDowngradeTypeInput, transferDowngradeTypeOnDB, [
        'id',
      ]);

      return await transactionManager
        .getRepository(TransferDowngradeType)
        .save(transferDowngradeTypeOnDB);
    });
  }

  //Delete
  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: TransferDowngradeType[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, [
      'requestsForTransfersDowngrades',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(TransferDowngradeType)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
