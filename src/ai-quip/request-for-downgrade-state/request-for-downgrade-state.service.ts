import { Inject, Injectable } from '@nestjs/common';
import { CreateRequestForDowngradeStateInput } from './dto/create-request-for-downgrade-state.input';
import { UpdateRequestForDowngradeStateInput } from './dto/update-request-for-downgrade-state.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { RequestForDowngradeState } from './entities/request-for-downgrade-state.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { RequestForDowngradeStatePaginationDtoOut } from './dto/pagination-request-for-downgrade-state.dto';
import { reasign } from '../../config/util/algorithm/reasign';

@Injectable()
export class RequestForDowngradeStateService extends CrudServiceBase<RequestForDowngradeState> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(RequestForDowngradeState));
  }

  //FindAllPagination
  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RequestForDowngradeStatePaginationDtoOut> {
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
        .getRepository(RequestForDowngradeState)
        .createQueryBuilder('request-for-downgrade-states'),
      orSearchFields,
      select,
      reports,
    );
  }

  //FindOne
  async findOne(id: string): Promise<RequestForDowngradeState> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestForDowngradeState)
        .findOneOrFail({
          where: {
            id: id,
          },
        });
    });
  }

  //FindByName
  async findByName(name: string): Promise<RequestForDowngradeState | null> {
    try {
      return await this.connection.transaction(async (transactionManager) => {
        return await transactionManager
          .getRepository(RequestForDowngradeState)
          .findOneOrFail({
            where: {
              name: name,
            },
          });
      });
    } catch (error) {
      console.error(
        `Error finding RequestForDowngradeState by name ${name}:`,
        error,
      );
      return null;
    }
  }

  //Create
  async createRequestForDowngradeState(
    createRequestForDowngradeStateInput: CreateRequestForDowngradeStateInput,
  ): Promise<RequestForDowngradeState> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestForDowngradeState)
        .save(createRequestForDowngradeStateInput);
    });
  }

  //Update
  async updateRequestForDowngradeState(
    updateRequestForDowngradeStateInput: UpdateRequestForDowngradeStateInput,
  ): Promise<RequestForDowngradeState> {
    return await this.connection.transaction(async (transactionManager) => {
      const requestForDowngradeStateOnDB = await transactionManager
        .getRepository(RequestForDowngradeState)
        .findOneOrFail({
          where: {
            id: updateRequestForDowngradeStateInput.id,
          },
        });

      reasign(
        updateRequestForDowngradeStateInput,
        requestForDowngradeStateOnDB,
        ['id'],
      );

      return await transactionManager
        .getRepository(RequestForDowngradeState)
        .save(requestForDowngradeStateOnDB);
    });
  }

  //Delete
  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: RequestForDowngradeState[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, [
      'requestsForTechnicalDowngrades',
      'requestsForTransfersDowngrades',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(RequestForDowngradeState)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
