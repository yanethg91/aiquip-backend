import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { RequestsForTransfersDowngradesPaginationDtoOut } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { CreateRequestsForTransfersDowngradesInput } from './dto/requests-for-transfers-downgrades-create.input';

@Injectable()
export class RequestsForTransfersDowngradesService extends CrudServiceBase<RequestsForTransfersDowngrades> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(RequestsForTransfersDowngrades));
  }

  //FindAll
  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RequestsForTransfersDowngradesPaginationDtoOut> {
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
        .getRepository(RequestsForTransfersDowngrades)
        .createQueryBuilder('requestsForTransfersDowngrades'),
      orSearchFields,
      select,
      reports,
    );
  }

  //FindeOne
  async findOneById(id: string): Promise<RequestsForTransfersDowngrades> {
    const request = await this.connection
      .getRepository(RequestsForTransfersDowngrades)
      .findOne({
        where: { id },
        relations: [
          'issuingLegalPerson',
          'receivingLegalPerson',
          'state',
          'typeOfTransfer',
          'equipment',
        ],
      });

    if (!request) {
      throw new Error('Request not found');
    }
    console.log('Request:', request); // Verifica el objeto completo

    return request;
  }

  //Create
  async createRequestForTransferDowngrade(
    createRequestForTransferDowngrade: CreateRequestsForTransfersDowngradesInput,
  ): Promise<RequestsForTransfersDowngrades> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestsForTransfersDowngrades)
        .save(createRequestForTransferDowngrade);
    });
  }

  //Remove
  async removeRequestsForTransfersDowngrades(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: RequestsForTransfersDowngrades[] = await this.findByIds(
      ids,
      true,
    );
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(RequestsForTransfersDowngrades)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
