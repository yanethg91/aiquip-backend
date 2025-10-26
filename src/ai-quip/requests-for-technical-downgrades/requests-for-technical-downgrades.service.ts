/* eslint-disable prefer-const */
import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { RequestsForTechnicalDowngrades } from './entities/requests-for-technical-downgrades.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource, Repository, SelectQueryBuilder } from 'typeorm';
import { RequestsForTechnicalDowngradesPaginationDtoOut } from './dto/requests-for-technical-downgrades-pagination.dto';
import { CreateRequestsForTechnicalDowngradesInput } from './dto/requests-for-technical-downgrades-create-input';
import { WorkflowStatusTransition } from '../workflow-status-transition/entities/workflow-status-transition.entity';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { Equipment } from '../equipment/entities/equipment.entity';
import { CurrentSituation } from '../current-situation/entities/current-situation.entity';
import { CurrentSituationTemp } from '../current-situation-temp/entities/current-situation-temp.entity';
import { ApproveRequestForTechnicalDowngradesInput } from './dto/approve-request-for-technical-downgrades.input';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';

@Injectable()
export class RequestsForTechnicalDowngradesService extends CrudServiceBase<RequestsForTechnicalDowngrades> {
  constructor(
    @Inject(DATA_CONNECTION) private connection: DataSource,
    @InjectRepository(WorkflowStatusTransition)
    private readonly workflowStatusRepository: Repository<WorkflowStatusTransition>,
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
    super(connection.getRepository(RequestsForTechnicalDowngrades));
  }

  //FindAll
  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<RequestsForTechnicalDowngradesPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;

    let query: SelectQueryBuilder<RequestsForTechnicalDowngrades>;
    query = this.connection
      .getRepository(RequestsForTechnicalDowngrades)
      .createQueryBuilder('requestsForTechnicalDowngrades')
      .leftJoinAndSelect('requestsForTechnicalDowngrades.madeBy', 'madeBy')
      .leftJoinAndSelect(
        'requestsForTechnicalDowngrades.approvedBy',
        'approvedBy',
      )
      .leftJoinAndSelect('requestsForTechnicalDowngrades.state', 'state')
      .leftJoinAndSelect(
        'requestsForTechnicalDowngrades.equipment',
        'equipment',
      )
      .leftJoinAndSelect('equipment.province', 'province')
      .leftJoinAndSelect('equipment.classifier', 'classifier')
      .leftJoinAndSelect('equipment.technicalState', 'technicalState')
      .leftJoinAndSelect('equipment.legalPerson', 'legalPerson')
      .leftJoinAndSelect('equipment.equipmentEngine', 'equipmentEngine')
      .leftJoinAndSelect('classifier.country', 'country')
      .leftJoinAndSelect('classifier.brand', 'brand')
      .leftJoinAndSelect('classifier.model', 'model')
      .where(
        'requestsForTechnicalDowngrades.isApproved = :approved OR requestsForTechnicalDowngrades.isApproved IS NULL',
        { approved: null },
      );

    const total = await query.getCount();
    const paginatedData = await query
      .skip(paginate.skip)
      .take(paginate.take)
      .getMany();
    const paginationResult: RequestsForTechnicalDowngradesPaginationDtoOut = {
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
    //     .getRepository(RequestsForTechnicalDowngrades)
    //     .createQueryBuilder('requestsForTechnicalDowngrades')
    //     .where('requestsForTechnicalDowngrades.isApproved = :approved', {
    //       approved: false,
    //     }),
    //   orSearchFields,
    //   select,
    //   reports,
    // );
  }

  //Create
  async createRequestForTechnicalDowngrade(
    createRequestForTechnicalDowngradeInput: CreateRequestsForTechnicalDowngradesInput,
  ): Promise<RequestsForTechnicalDowngrades> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(RequestsForTechnicalDowngrades)
        .save(createRequestForTechnicalDowngradeInput);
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

    const queryBuilder = this.workflowStatusRepository
      .createQueryBuilder('transition')
      .innerJoinAndSelect('transition.initialWorkflowStatus', 'initialStatus')
      .innerJoinAndSelect('transition.finalWorkflowStatus', 'finalStatus')
      .innerJoinAndSelect('transition.techLowTypes', 'techLowType')
      .where('initialStatus.id = :statusId', { statusId })
      .andWhere('initialStatus.id != finalStatus.id')
      .andWhere('techLowType.id = :techLowTypeId', { techLowTypeId })
      .andWhere('techLowType.typeId = 1');

    const workflowStatusTransition: WorkflowStatusTransition =
      await queryBuilder.getOneOrFail();

    const count: number = await queryBuilder.getCount();
    return {
      workflowStatusTransition: workflowStatusTransition,
      isFinal: count > 0,
    };
  }

  // async approveTechnicalDowngrades(
  //   requestForTechnicalDowngradeInput: ApproveRequestForTechnicalDowngradesInput,
  // ): Promise<boolean> {
  //   const legalPerson: LegalPerson = await this.connection.transaction(
  //     async (transactionManager) => {
  //       return await transactionManager.getRepository(LegalPerson).findOne({
  //         where: {
  //           id: requestForTechnicalDowngradeInput.securityUserData
  //             .legalPersonDetails.id,
  //         },
  //       });
  //     },
  //   );
  //   console.log('Entidad logueada: ', legalPerson);

  //   for (const id of requestForTechnicalDowngradeInput.ids) {
  //     const requestForTechnicalDowngrade = await this.connection.transaction(
  //       async (transactionManager) => {
  //         return await transactionManager
  //           .getRepository(RequestsForTechnicalDowngrades)
  //           .findOne({
  //             where: { id: id },
  //             relations: [
  //               'equipment',
  //               'downgradeType',
  //               'state',
  //               'equipment.currentSituation',
  //             ],
  //           });
  //       },
  //     );

  //     console.log('Solicitud de baja técnica: ', requestForTechnicalDowngrade);

  //     const initialWorkflowStatus: WorkflowStatus =
  //       requestForTechnicalDowngrade.state;

  //     const techLowType: TechLowType =
  //       requestForTechnicalDowngrade.downgradeType;

  //     const result = await this.isFinal(
  //       initialWorkflowStatus.id,
  //       techLowType.id,
  //     );

  //     console.log('Resultado: ', result);

  //     if (!result.isFinal) {
  //       console.log('No es último nodo de transición...');
  //       requestForTechnicalDowngrade.state =
  //         result.workflowStatusTransition.finalWorkflowStatus;
  //       await this.connection.transaction(async (transactionManaget) => {
  //         await transactionManaget
  //           .getRepository(RequestsForTechnicalDowngrades)
  //           .save(requestForTechnicalDowngrade);
  //       });
  //     } else {
  //       console.log('Es último nodo de transición...');
  //       legalPerson.equipments.push(requestForTechnicalDowngrade.equipment);
  //       requestForTechnicalDowngrade.equipment.legalPerson = legalPerson;
  //       requestForTechnicalDowngrade.equipment.isDecommissioned = true;

  //       await this.connection.transaction(async (transactionManager) => {
  //         await transactionManager.getRepository(LegalPerson).save(legalPerson);
  //         await transactionManager
  //           .getRepository(Equipment)
  //           .save(requestForTechnicalDowngrade.equipment);
  //       });
  //     }
  //   }

  //   return true;
  // }

  async approveTechnicalDowngrades(
    requestForTechnicalDowngradeInput: ApproveRequestForTechnicalDowngradesInput,
  ): Promise<boolean> {
    const { securityUserData, ids } = requestForTechnicalDowngradeInput;
    const legalPersonId = securityUserData.legalPersonDetails.id;

    // Obtener la entidad LegalPerson una sola vez
    const legalPerson = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager.getRepository(LegalPerson).findOne({
          where: { id: legalPersonId },
          relations: ['equipments'],
        });
      },
    );

    // Procesar todas las solicitudes en paralelo
    await Promise.all(
      ids.map(async (id) => {
        await this.processTechnicalDowngradeRequest(id, legalPerson);
      }),
    );

    return true;
  }

  async denyTechnicalDowngrades(
    requestForTechnicalDowngradeInput: ApproveRequestForTechnicalDowngradesInput,
  ): Promise<boolean> {
    const legalPerson: LegalPerson = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager.getRepository(LegalPerson).findOne({
          where: {
            id: requestForTechnicalDowngradeInput.securityUserData
              .legalPersonDetails.id,
          },
        });
      },
    );

    for (const id of requestForTechnicalDowngradeInput.ids) {
      const requestForTechnicalDowngrade = await this.connection.transaction(
        async (transactionManager) => {
          return await transactionManager
            .getRepository(RequestsForTechnicalDowngrades)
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

      console.log('Solicitud de baja técnica: ', requestForTechnicalDowngrade);

      const initialWorkflowStatus: WorkflowStatus =
        requestForTechnicalDowngrade.state;

      const techLowType: TechLowType =
        requestForTechnicalDowngrade.downgradeType;

      const result = await this.isFinal(
        initialWorkflowStatus.id,
        techLowType.id,
      );
    }

    return true;
  }

  private async processTechnicalDowngradeRequest(
    id: string,
    legalPerson: LegalPerson,
  ): Promise<void> {
    // Obtener la solicitud con todas las relaciones necesarias
    const requestForTechnicalDowngrade = await this.connection.transaction(
      async (transactionManager) => {
        return await transactionManager
          .getRepository(RequestsForTechnicalDowngrades)
          .findOne({
            where: { id },
            relations: [
              'equipment',
              'downgradeType',
              'state',
              'equipment.currentSituation',
            ],
          });
      },
    );

    const {
      state: initialWorkflowStatus,
      downgradeType: techLowType,
      equipment,
    } = requestForTechnicalDowngrade;
    const result = await this.isFinal(initialWorkflowStatus.id, techLowType.id);

    if (!result.isFinal) {
      console.log('No es último nodo de transición...');
      await this.handleNonFinalTransition(requestForTechnicalDowngrade, result);
    } else {
      console.log('Es último nodo de transición...');
      await this.handleFinalTransition(
        requestForTechnicalDowngrade,
        legalPerson,
      );
    }
  }

  private async handleNonFinalTransition(
    request: RequestsForTechnicalDowngrades,
    result: any,
  ): Promise<void> {
    request.state = result.workflowStatusTransition.finalWorkflowStatus;

    await this.connection.transaction(async (transactionManager) => {
      await transactionManager
        .getRepository(RequestsForTechnicalDowngrades)
        .save(request);
    });
  }

  private async handleFinalTransition(
    request: RequestsForTechnicalDowngrades,
    legalPerson: LegalPerson,
  ): Promise<void> {
    const { equipment } = request;

    if (!legalPerson.equipments && legalPerson.equipments.length == 0) {
      legalPerson.equipments = [];
    }

    legalPerson.equipments.push(equipment);
    equipment.legalPerson = legalPerson;
    equipment.isDecommissioned = true;
    request.isApproved = true;
    request.issuingLegalPerson = legalPerson;

    await this.connection.transaction(async (transactionManager) => {
      // Ejecutar ambas operaciones en la misma transacción
      await transactionManager.save(RequestsForTechnicalDowngrades, request);
      await transactionManager.save(LegalPerson, legalPerson);
      await transactionManager.save(Equipment, equipment);
    });
  }
}
