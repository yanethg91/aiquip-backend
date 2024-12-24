import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { RequestsForTechnicalDowngrades } from './entities/requests-for-technical-downgrades.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { RequestsForTechnicalDowngradesPaginationDto } from './dto/requests-for-technical-downgrades-pagination.dto';
import { CreateRequestsForTechnicalDowngradesInput } from './dto/requests-for-technical-downgrades-create-input';

@Injectable()
export class RequestsForTechnicalDowngradesService extends CrudServiceBase<RequestsForTechnicalDowngrades> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(RequestsForTechnicalDowngrades));
  }

  //FindAll
  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RequestsForTechnicalDowngradesPaginationDto> {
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
        .getRepository(RequestsForTechnicalDowngrades)
        .createQueryBuilder('RequestsForTechnicalDowngrades'),
      orSearchFields,
      select,
      reports,
    );
  }

  //Create
  async createRequestsForTechnicalDowngrades(
    createRequestsForTechnicalDowngradesInput: CreateRequestsForTechnicalDowngradesInput,
  ): Promise<RequestsForTechnicalDowngrades> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestsForTechnicalDowngrades)
        .save(createRequestsForTechnicalDowngradesInput);
    });
  }

  //Remove
  async removeRequestsForTechnicalDowngrades(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    const leftId: RequestsForTechnicalDowngrades[] = await this.findByIds(
      ids,
      true,
    );
    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);
    await this.connection
      .getRepository(RequestsForTechnicalDowngrades)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
