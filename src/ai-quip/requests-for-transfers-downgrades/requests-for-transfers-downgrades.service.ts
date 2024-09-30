import { PaginateDTO, Pagination } from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { RequestsForTransfersDowngradesPaginationDto } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { CreateRequestsForTransfersDowngradesDto } from './dto/requests-for-transfers-downgrades-create.dto';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';

@Injectable()
export class RequestsForTransfersDowngradesService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RequestsForTransfersDowngradesPaginationDto> {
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
        .createQueryBuilder('RequestsForTransfersDowngrades'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createRequestsForTransfersDowngrades(
    createRequestsForTransfersDowngrades: CreateRequestsForTransfersDowngradesDto,
  ): Promise<RequestsForTransfersDowngrades> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestsForTransfersDowngrades)
        .save(createRequestsForTransfersDowngrades);
    });
  }
}
