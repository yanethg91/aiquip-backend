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
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { ApproveRequestForTransfersDowngradesInput } from './dto/approve-request-for-transfers-downgrades.input';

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
          'downgradeType',
          'equipment',
        ],
      });

    if (!request) {
      throw new Error('Request not found');
    }
    console.log('Request:', request); // Verifica el objeto completo

    return request;
  }

  async findOneByTechLowName(name: string): Promise<TechLowType> {
    console.log('Nombre del parametro: ', name);
    const techLowType: TechLowType = await this.connection
      .getRepository(TechLowType)
      .findOne({ where: { name: name } });
    console.log('TechLowType: ', techLowType);
    if (techLowType) {
      return techLowType;
    } else {
      console.log('Error: Tipo de baja no encontrado.');
      throw new Error('Tipo de baja no encontrado.');
    }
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

  async findRequestForDowngradeStateById(
    id: string,
  ): Promise<RequestsForTransfersDowngrades> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestsForTransfersDowngrades)
        .findOne({ where: { id: id } });
    });
  }

  async approve(
    requestForTransfersDowngrdesInput: ApproveRequestForTransfersDowngradesInput,
  ): Promise<boolean> {
    console.log(
      'Información proveniente del frontend...',
      requestForTransfersDowngrdesInput,
    );
    for (const id of requestForTransfersDowngrdesInput.ids) {
      const requestForTransferDowngrade = await this.connection.transaction(
        async (transactionManager) => {
          return await transactionManager
            .getRepository(RequestsForTransfersDowngrades)
            .findOne({
              where: { id: id },
              relations: ['equipment', 'downgradeType', 'state'],
            });
        },
      );

      console.log(
        'RequestForTransferDowngrades object: ',
        requestForTransferDowngrade,
      );
    }
    return true;
  }
}
