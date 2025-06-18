import { Inject, Injectable } from '@nestjs/common';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { DataSource, In, Repository } from 'typeorm';
import { PaginationWorkflowStatusTransitionDto } from './dto/pagination-workflow-status-transition.dto';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';

@Injectable()
export class WorkflowStatusTransitionService extends CrudServiceBase<WorkflowStatusTransition> {
  constructor(
    @Inject(DATA_CONNECTION)
    private connection: DataSource,
    @InjectRepository(WorkflowStatusTransition)
    private readonly workflowStatusTransitionRepository: Repository<WorkflowStatusTransition>,
    @InjectRepository(WorkflowStatus)
    private readonly workflowStatusRepository: Repository<WorkflowStatus>,
    @InjectRepository(LegalPerson)
    private readonly legalPersonRepository: Repository<LegalPerson>,
    @InjectRepository(TechLowType)
    private readonly techLowTypeRepository: Repository<TechLowType>,
  ) {
    super(connection.getRepository(WorkflowStatusTransition));
  }

  async create(
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ): Promise<boolean> {
    return this.workflowStatusRepository.manager.transaction(
      async (transactionManager) => {
        const {
          initialWorkflowStatusId,
          finalWorkflowStatusId,
          legalPersonIds,
          techLowTypeIds,
        } = createWorkflowStatusTransitionInput;

        const workflowStatusTransition: WorkflowStatusTransition =
          new WorkflowStatusTransition();

        await transactionManager
          .getRepository(WorkflowStatusTransition)
          .save(workflowStatusTransition);

        if (initialWorkflowStatusId) {
          const initWFStatus: WorkflowStatus = await transactionManager.findOne(
            WorkflowStatus,
            {
              where: { id: initialWorkflowStatusId },
            },
          );
          if (initWFStatus) {
            workflowStatusTransition.initialWorkflowStatus = initWFStatus;
          }
        }

        if (finalWorkflowStatusId) {
          const finalWFStatus: WorkflowStatus =
            await transactionManager.findOne(WorkflowStatus, {
              where: { id: finalWorkflowStatusId },
            });
          if (finalWFStatus) {
            workflowStatusTransition.finalWorkflowStatus = finalWFStatus;
          }
        }

        if (techLowTypeIds) {
          workflowStatusTransition.techLowTypes =
            await transactionManager.findBy(TechLowType, {
              id: In(techLowTypeIds),
            });
        }

        if (legalPersonIds) {
          workflowStatusTransition.legalPersons =
            await transactionManager.findBy(LegalPerson, {
              id: In(legalPersonIds),
            });
        }

        await transactionManager.save(
          WorkflowStatusTransition,
          workflowStatusTransition,
        );
        return true;
      },
    );

    // if (techLowTypeIds) {
    //   workflowStatusTransition.techLowTypes = [];
    //   for (const techLowTypeId of techLowTypeIds) {
    //     const techEntity: TechLowType =
    //       await this.techLowTypeRepository.findOne({
    //         where: { id: techLowTypeId },
    //       });
    //     if (techEntity) {
    //       if (
    //         !workflowStatusTransition.techLowTypes ||
    //         workflowStatusTransition.techLowTypes.length == 0
    //       ) {
    //         workflowStatusTransition.techLowTypes = [];
    //       }
    //       workflowStatusTransition.techLowTypes.push(techEntity);
    //       if (
    //         !techEntity.workflowStatusTransitions ||
    //         techEntity.workflowStatusTransitions.length == 0
    //       ) {
    //         techEntity.workflowStatusTransitions = [];
    //       }
    //       techEntity.workflowStatusTransitions.push(workflowStatusTransition);
    //       await this.techLowTypeRepository.save(techEntity);
    //     }
    //   }
    // }
    //
    // if (legalPersonIds) {
    //   workflowStatusTransition.legalPersons = [];
    //   for (const legalPersonId of legalPersonIds) {
    //     const legalPersonEntity: LegalPerson =
    //       await this.legalPersonRepository.findOne({
    //         where: { id: legalPersonId },
    //       });
    //     if (legalPersonEntity) {
    //       if (
    //         !workflowStatusTransition.legalPersons ||
    //         workflowStatusTransition.legalPersons.length == 0
    //       ) {
    //         workflowStatusTransition.legalPersons = [];
    //       }
    //       workflowStatusTransition.legalPersons.push(legalPersonEntity);
    //       if (
    //         !legalPersonEntity.workflowStatusTransitions ||
    //         legalPersonEntity.workflowStatusTransitions.length == 0
    //       ) {
    //         legalPersonEntity.workflowStatusTransitions = [];
    //       }
    //       legalPersonEntity.workflowStatusTransitions.push(
    //         workflowStatusTransition,
    //       );
    //       await this.legalPersonRepository.save(legalPersonEntity);
    //     }
    //   }
    // }
    //
    // if (initialWorkflowStatusId) {
    //   const initWFStatus: WorkflowStatus =
    //     await this.workflowStatusRepository.findOne({
    //       where: { id: initialWorkflowStatusId },
    //     });
    //   if (initWFStatus) {
    //     workflowStatusTransition.initialWorkflowStatus = initWFStatus;
    //     if (
    //       !initWFStatus.initialWorkflowStatusTransitions ||
    //       initWFStatus.initialWorkflowStatusTransitions.length == 0
    //     ) {
    //       initWFStatus.initialWorkflowStatusTransitions = [];
    //     }
    //     initWFStatus.initialWorkflowStatusTransitions.push(
    //       workflowStatusTransition,
    //     );
    //     await this.workflowStatusRepository.save(initWFStatus);
    //   }
    // }
    //
    // if (finalWorkflowStatusId) {
    //   const finalWFStatus: WorkflowStatus =
    //     await this.workflowStatusRepository.findOne({
    //       where: { id: finalWorkflowStatusId },
    //     });
    //   if (finalWFStatus) {
    //     workflowStatusTransition.finalWorkflowStatus = finalWFStatus;
    //     if (
    //       !finalWFStatus.finalWorkflowStatusTransitions ||
    //       finalWFStatus.finalWorkflowStatusTransitions.length == 0
    //     ) {
    //       finalWFStatus.finalWorkflowStatusTransitions = [];
    //     }
    //     finalWFStatus.finalWorkflowStatusTransitions.push(
    //       workflowStatusTransition,
    //     );
    //
    //     await this.workflowStatusRepository.save(finalWFStatus);
    //   }
    // }
    //
    // console.log('Datos a guardar: ', workflowStatusTransition);
    //
    // await this.workflowStatusTransitionRepository.save(
    //   workflowStatusTransition,
    // );
    //
    // return true;
  }

  async findAll(): Promise<WorkflowStatusTransition[]> {
    return await this.workflowStatusTransitionRepository.find();
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<PaginationWorkflowStatusTransitionDto> {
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
      this.workflowStatusTransitionRepository.createQueryBuilder(
        'workflowStatusTransition',
      ),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<WorkflowStatusTransition> {
    return await this.workflowStatusTransitionRepository.findOne({
      where: { id: id },
    });
  }

  async update(
    updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput,
  ) {
    const {
      id,
      techLowTypeIds,
      initialWorkflowStatusId,
      finalWorkflowStatusId,
      legalPersonIds,
    } = updateWorkflowStatusTransitionInput;
    const workflowStatusTransition: WorkflowStatusTransition =
      await this.workflowStatusTransitionRepository.findOne({
        where: { id: id },
        relations: ['techLowTypes', 'legalPersons'],
      });

    if (techLowTypeIds) {
      if (
        !workflowStatusTransition.techLowTypes ||
        workflowStatusTransition.techLowTypes.length == 0
      ) {
        workflowStatusTransition.techLowTypes = [];
      }

      for (const techLowTypeId of techLowTypeIds) {
        const techEntity: TechLowType =
          await this.techLowTypeRepository.findOne({
            where: { id: techLowTypeId },
          });
        if (techEntity) {
          workflowStatusTransition.techLowTypes = [];
          workflowStatusTransition.techLowTypes.push(techEntity);
          if (
            !techEntity.workflowStatusTransitions ||
            techEntity.workflowStatusTransitions.length == 0
          ) {
            techEntity.workflowStatusTransitions = [];
          }
          techEntity.workflowStatusTransitions.push(workflowStatusTransition);
          await this.techLowTypeRepository.save(techEntity);
        }
      }
    }

    if (legalPersonIds) {
      if (
        !workflowStatusTransition.legalPersons ||
        workflowStatusTransition.legalPersons.length == 0
      ) {
        workflowStatusTransition.legalPersons = [];
      }

      for (const legalPersonId of legalPersonIds) {
        const legalPersonEntity: LegalPerson =
          await this.legalPersonRepository.findOne({
            where: { id: legalPersonId },
          });
        if (legalPersonEntity) {
          workflowStatusTransition.legalPersons.push(legalPersonEntity);
          if (
            !legalPersonEntity.workflowStatusTransitions ||
            legalPersonEntity.workflowStatusTransitions.length == 0
          ) {
            legalPersonEntity.workflowStatusTransitions = [];
          }
          legalPersonEntity.workflowStatusTransitions.push(
            workflowStatusTransition,
          );
          await this.legalPersonRepository.save(legalPersonEntity);
        }
      }
    }

    if (initialWorkflowStatusId) {
      const initWFStatus: WorkflowStatus =
        await this.workflowStatusRepository.findOne({
          where: { id: initialWorkflowStatusId },
        });
      if (initWFStatus) {
        workflowStatusTransition.initialWorkflowStatus = initWFStatus;
        if (
          !initWFStatus.initialWorkflowStatusTransitions ||
          initWFStatus.initialWorkflowStatusTransitions.length == 0
        ) {
          initWFStatus.initialWorkflowStatusTransitions = [];
        }
        initWFStatus.initialWorkflowStatusTransitions.push(
          workflowStatusTransition,
        );
        await this.workflowStatusRepository.save(initWFStatus);
      }
    }

    if (finalWorkflowStatusId) {
      const finalWFStatus: WorkflowStatus =
        await this.workflowStatusRepository.findOne({
          where: { id: finalWorkflowStatusId },
        });
      if (finalWFStatus) {
        workflowStatusTransition.finalWorkflowStatus = finalWFStatus;
        if (
          !finalWFStatus.finalWorkflowStatusTransitions ||
          finalWFStatus.finalWorkflowStatusTransitions.length == 0
        ) {
          finalWFStatus.finalWorkflowStatusTransitions = [];
        }
        finalWFStatus.finalWorkflowStatusTransitions.push(
          workflowStatusTransition,
        );

        await this.workflowStatusRepository.save(finalWFStatus);
      }
    }

    await this.workflowStatusTransitionRepository.save(
      workflowStatusTransition,
    );

    return true;
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    let leftId: WorkflowStatusTransition[] = await this.findByIds(ids, true);
    leftId = this.excludeWithRelations(leftId, [
      'initialWorkflowStatus',
      'finalWorkflowStatus',
      'techLowTypes',
      'legalPersons',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(WorkflowStatusTransition)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);
    return true;
  }
}
