/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable prefer-const */
import {
  CrudServiceBase,
  PaginateDTO,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, Repository, SelectQueryBuilder } from 'typeorm';
import { RequestsForTransfersDowngradesPaginationDtoOut } from './dto/requests-for-transfers-downgrades-pagination.dto';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { CreateRequestsForTransfersDowngradesInput } from './dto/requests-for-transfers-downgrades-create.input';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { ApproveRequestForTransfersDowngradesInput } from './dto/approve-request-for-transfers-downgrades.input';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';
import { WorkflowStatusTransition } from '../workflow-status-transition/entities/workflow-status-transition.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Equipment } from '../equipment/entities/equipment.entity';
import { CurrentSituation } from '../current-situation/entities/current-situation.entity';
import { CurrentSituationTemp } from '../current-situation-temp/entities/current-situation-temp.entity';

@Injectable()
export class RequestsForTransfersDowngradesService extends CrudServiceBase<RequestsForTransfersDowngrades> {
  constructor(
    @Inject(DATA_CONNECTION) private connection: DataSource,
    @InjectRepository(WorkflowStatusTransition)
    private readonly workflowStatusTransitionRepository: Repository<WorkflowStatusTransition>,
    @InjectRepository(TechLowType)
    private readonly techLowTypeRepository: Repository<TechLowType>,
    @InjectRepository(LegalPerson)
    private readonly legalPersonRepository: Repository<LegalPerson>,
    @InjectRepository(Equipment)
    private readonly equipmentRepository: Repository<Equipment>,
    @InjectRepository(CurrentSituation)
    private readonly currentSituationRepository: Repository<CurrentSituation>,
    @InjectRepository(CurrentSituationTemp)
    private readonly currentSituationTempRepository: Repository<CurrentSituationTemp>,
  ) {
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

    let query: SelectQueryBuilder<RequestsForTransfersDowngrades>;
    query = this.connection
      .getRepository(RequestsForTransfersDowngrades)
      .createQueryBuilder('requestsForTransfersDowngrades')
      .leftJoinAndSelect(
        'requestsForTransfersDowngrades.downgradeType',
        'downgradeType',
      )
      .leftJoinAndSelect('requestsForTransfersDowngrades.state', 'state')
      .leftJoinAndSelect(
        'requestsForTransfersDowngrades.equipment',
        'equipment',
      )
      .leftJoinAndSelect(
        'requestsForTransfersDowngrades.issuingLegalPerson',
        'issuingLegalPerson',
      )
      .leftJoinAndSelect(
        'requestsForTransfersDowngrades.receivingLegalPerson',
        'receivingLegalPerson',
      )
      .where(
        '(requestsForTransfersDowngrades.isApproved = :approved OR requestsForTransfersDowngrades.isApproved IS NULL)',
        { approved: false },
      );

    const total = await query.getCount();
    const paginatedData = await query
      .skip(paginate.skip)
      .take(paginate.take)
      .getMany();
    const paginationResult: RequestsForTransfersDowngradesPaginationDtoOut = {
      count: total,
      items: paginatedData,
    };

    return paginationResult;

    // return await Pagination.paginate(
    //   skip,
    //   take,
    //   searchFields,
    //   sortField,
    //   this.connection
    //     .getRepository(RequestsForTransfersDowngrades)
    //     .createQueryBuilder('requestsForTransfersDowngrades')
    //     .where('requestsForTransfersDowngrades.isApproved = :approved', {
    //       approved: false,
    //     }),
    //   orSearchFields,
    //   select,
    //   reports,
    // );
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

  async findAllWorkflowStatusTransitionsByLegalPersonIdAndTechLowStatusId(
    legalPersonId: string,
    techLowStatusId: string,
  ): Promise<WorkflowStatusTransition[]> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(WorkflowStatusTransition)
        .find({
          where: {
            legalPersons: { id: legalPersonId },
            techLowTypes: { id: techLowStatusId },
          },
          relations: [
            'legalPersons',
            'techLowTypes',
            'initialWorkflowStatus',
            'finalWorkflowStatus',
          ],
        });
    });
  }

  /**
   * Verifica si un estado es final (no tiene transiciones de salida válidas)
   * @param statusId ID del estado a verificar
   * @param techLowTypeId ID del tipo de baja/traslado
   * @returns Promise<boolean> true si es estado final, false si no lo es
   */
  async isFinal(statusId: string, techLowTypeId: string) {
    const techLowType: TechLowType = await this.techLowTypeRepository.findOne({
      where: { id: techLowTypeId },
    });
    if (!techLowType) {
      console.log(`TechLowType con ID ${techLowTypeId} no encontrado.`);
      throw new Error(`TechLowType con ID ${techLowTypeId} no encontrado.`);
    }

    const queryBuilder = this.workflowStatusTransitionRepository
      .createQueryBuilder('transition')
      .innerJoinAndSelect('transition.initialWorkflowStatus', 'initialStatus')
      .innerJoinAndSelect('transition.finalWorkflowStatus', 'finalStatus')
      .innerJoinAndSelect('transition.techLowTypes', 'techLowType')
      .where('initialStatus.id = :statusId', { statusId })
      .andWhere('initialStatus.id != finalStatus.id')
      .andWhere('techLowType.id = :techLowTypeId', { techLowTypeId })
      .andWhere('techLowType.typeId <> 1'); // Solo traslados.

    const workflowStatusTransition: WorkflowStatusTransition =
      await queryBuilder.getOneOrFail();

    const count: number = await queryBuilder.getCount();
    return {
      workflowStatusTransition: workflowStatusTransition,
      isFinal: count === 0,
    };
  }

  async approveTransfers(
    requestForTransfersDowngrdesInput: ApproveRequestForTransfersDowngradesInput,
  ): Promise<boolean> {
    const legalPerson: LegalPerson = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager.getRepository(LegalPerson).findOne({
          where: {
            id: requestForTransfersDowngrdesInput.securityUserData
              .legalPersonDetails.id,
          },
          relations: ['equipments'],
        });
      },
    );
    console.log('Entidad logueada: ', legalPerson);

    for (const id of requestForTransfersDowngrdesInput.ids) {
      const requestForTransferDowngrade = await this.connection.transaction(
        async (transactionManager) => {
          return await transactionManager
            .getRepository(RequestsForTransfersDowngrades)
            .findOne({
              where: { id: id },
              relations: [
                'equipment',
                'downgradeType',
                'state',
                'receivingLegalPerson',
                'equipment.currentSituation',
              ],
            });
        },
      );

      console.log('Solicitud de traslado: ', requestForTransferDowngrade);

      const currentWorkflowStatus: WorkflowStatus =
        requestForTransferDowngrade.state;

      const techLowType: TechLowType =
        requestForTransferDowngrade.downgradeType;

      const result = await this.isFinal(
        currentWorkflowStatus.id,
        techLowType.id,
      );

      console.log('Resultado: ', result);
      if (!result.isFinal) {
        requestForTransferDowngrade.state =
          result.workflowStatusTransition.finalWorkflowStatus;
        await this.connection.transaction(async (transactionManager) => {
          return await transactionManager
            .getRepository(RequestsForTransfersDowngrades)
            .save(requestForTransferDowngrade);
        });
      } else {
        if (
          !requestForTransferDowngrade.receivingLegalPerson.equipments &&
          requestForTransferDowngrade.receivingLegalPerson.equipments.length ==
            0
        ) {
          requestForTransferDowngrade.receivingLegalPerson.equipments = [];
        }

        requestForTransferDowngrade.receivingLegalPerson.equipments.push(
          requestForTransferDowngrade.equipment,
        );
        requestForTransferDowngrade.isApproved = true;
        requestForTransferDowngrade.equipment.legalPerson =
          requestForTransferDowngrade.receivingLegalPerson;

        await this.connection.transaction(async (transactionManager) => {
          await transactionManager.save(
            RequestsForTransfersDowngrades,
            requestForTransferDowngrade,
          );
          await transactionManager.save(LegalPerson, receivingLegalPerson);
          await transactionManager.save(Equipment, equipment);
        });
      }
    }
    return true;
  }

  async denyTransfers(
    requestForTransfersDowngrdesInput: ApproveRequestForTransfersDowngradesInput,
  ): Promise<boolean> {
    const legalPerson: LegalPerson = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager.getRepository(LegalPerson).findOne({
          where: {
            id: requestForTransfersDowngrdesInput.securityUserData
              .legalPersonDetails.id,
          },
        });
      },
    );

    for (const id of requestForTransfersDowngrdesInput.ids) {
      const requestForTransferDowngrade = await this.connection.transaction(
        async (transactionManager) => {
          return await transactionManager
            .getRepository(RequestsForTransfersDowngrades)
            .findOne({
              where: { id: id },
              relations: [
                'equipment',
                'downgradeType',
                'state',
                'equipment.currentSituation',
              ],
            });
        },
      );

      const initialWorkflowStatus: WorkflowStatus =
        requestForTransferDowngrade.state;

      const techLowType: TechLowType =
        requestForTransferDowngrade.downgradeType;

      console.log(
        'RequestForTransferDowngrades object: ',
        requestForTransferDowngrade,
      );

      const result = await this.isFinal(
        initialWorkflowStatus.id,
        techLowType.id,
      );

      console.log('Resultados: ', result);

      requestForTransferDowngrade.state =
        result.workflowStatusTransition.finalWorkflowStatus;
      await this.connection.transaction(async (transactionManager) => {
        return transactionManager
          .getRepository(RequestsForTransfersDowngrades)
          .save(requestForTransferDowngrade);
      });
    }

    return true;
  }
}
