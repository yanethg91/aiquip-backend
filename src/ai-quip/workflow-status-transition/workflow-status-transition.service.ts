/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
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
import { DataSource, EntityManager, In, Repository } from 'typeorm';
import { PaginationWorkflowStatusTransitionDto } from './dto/pagination-workflow-status-transition.dto';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { CreateWorkflowStatusTransitionDto } from './dto/create-workflow-status-transition.dto';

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
  }

  async createWorkflowStatusTransition(
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ): Promise<CreateWorkflowStatusTransitionDto> {
    return this.workflowStatusRepository.manager.transaction(
      async (transactionManager) => {
        const {
          initialWorkflowStatusId,
          finalWorkflowStatusId,
          legalPersonIds,
          techLowTypeIds,
        } = createWorkflowStatusTransitionInput;

        // 1. Verificar cuáles techLowTypeIds ya tienen transiciones
        const existingTransitions = await transactionManager
          .getRepository(WorkflowStatusTransition)
          .createQueryBuilder('t')
          .innerJoin('t.techLowTypes', 'tech')
          .select(['tech.id as techId'])
          .where('tech.id IN (:...techLowTypeIds)', { techLowTypeIds })
          .andWhere('t.initialWorkflowStatusId = :initialId', {
            initialId: initialWorkflowStatusId,
          })
          .andWhere('t.finalWorkflowStatusId = :finalId', {
            finalId: finalWorkflowStatusId,
          })
          .getRawMany();

        const existingTechIds: any[] = existingTransitions.map((t) => t.techId);
        const newTechIds: string[] = techLowTypeIds.filter(
          (id) => !existingTechIds.includes(id),
        );

        // 2. Si todos ya existen, retornar sin crear
        if (newTechIds.length === 0) {
          return {
            success: false,
            createdCount: 0,
            skippedCount: techLowTypeIds.length,
            existingTechLowTypeIds: existingTechIds,
            message:
              'Todas las transiciones ya existen para los techLowTypeIds proporcionados',
          };
        }

        // 3. Crear solo las transiciones que no existen
        let createdCount = 0;

        // 4. Crear una transición por cada techLowTypeId nuevo
        for (const techId of newTechIds) {
          try {
            await this.createTransition(transactionManager, {
              ...createWorkflowStatusTransitionInput,
              techLowTypeIds: [techId], // Enviamos solo este ID
              legalPersonIds, // Mantenemos los legalPersonIds originales
            });
            createdCount++;
          } catch (error) {
            console.error(
              `Error creando transición para techLowTypeId ${techId}:`,
              error,
            );
          }
        }

        return {
          success: createdCount > 0,
          createdCount,
          skippedCount: existingTechIds.length,
          existingTechLowTypeIds: existingTechIds,
          message:
            existingTechIds.length > 0
              ? `Se crearon ${createdCount} transiciones. ${existingTechIds.length} ya existían.`
              : `Se crearon ${createdCount} transiciones exitosamente.`,
        };
      },
    );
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
  ): Promise<boolean> {
    console.log('Datos del front: ', updateWorkflowStatusTransitionInput);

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
        relations: [
          'techLowTypes',
          'legalPersons',
          'initialWorkflowStatus',
          'finalWorkflowStatus',
        ],
      });

    if (!workflowStatusTransition) {
      throw new Error(
        'La transición de flujo de trabajo no se encuentra en el sistema.',
      );
    }

    // Helper para manejar relaciones ManyToMany
    const handleManyToManyRelation = async <T extends { id: string }>(
      newIds: string[] | undefined,
      currentRelations: T[],
      repository: any,
      relationName: string,
    ) => {
      if (!newIds) return;

      // Inicializar array si no existen relaciones
      if (!currentRelations) {
        currentRelations = [];
      }

      // Filtrar IDs que ya existen
      const existingIds = new Set(currentRelations.map((rel) => rel.id));
      const idsToAdd = newIds.filter((id) => !existingIds.has(id));

      if (idsToAdd.length === 0) return;

      // Obtener entidades a agregar
      const entitiesToAdd = await Promise.all(
        idsToAdd.map((id) => repository.findOne({ where: { id } })),
      ).then((entities) => entities.filter(Boolean));

      if (entitiesToAdd.length === 0) return;

      // Agregar relaciones a la transición
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      currentRelations.push(...entitiesToAdd);

      // Actualizar relaciones inversas
      await Promise.all(
        entitiesToAdd.map(async (entity) => {
          if (!entity[relationName]) {
            entity[relationName] = [];
          }
          // Verificar si la relación inversa ya existe
          const relationExists = entity[relationName].some(
            (rel) => rel.id === workflowStatusTransition.id,
          );
          if (!relationExists) {
            entity[relationName].push(workflowStatusTransition);
            await repository.save(entity);
          }
        }),
      );
    };

    // Helper para relaciones ManyToOne/OneToMany
    const handleOneToManyRelation = async (
      newId: string | undefined,
      currentRelation: any,
      repository: any,
      relationProperty: string,
      inverseRelationName: string,
    ) => {
      if (!newId || (currentRelation && currentRelation.id === newId)) return;

      const newEntity = await repository.findOne({ where: { id: newId } });
      if (!newEntity) return;

      // Remover relación anterior si existe
      if (currentRelation) {
        if (currentRelation[inverseRelationName]) {
          currentRelation[inverseRelationName] = currentRelation[
            inverseRelationName
          ].filter((rel: any) => rel.id !== workflowStatusTransition.id);
          await repository.save(currentRelation);
        }
      }

      // Establecer nueva relación
      workflowStatusTransition[relationProperty] = newEntity;

      // Actualizar relación inversa
      if (!newEntity[inverseRelationName]) {
        newEntity[inverseRelationName] = [];
      }

      const relationExists = newEntity[inverseRelationName].some(
        (rel: any) => rel.id === workflowStatusTransition.id,
      );

      if (!relationExists) {
        newEntity[inverseRelationName].push(workflowStatusTransition);
        await repository.save(newEntity);
      }
    };

    // Manejar todas las relaciones
    await Promise.all([
      handleManyToManyRelation(
        techLowTypeIds,
        workflowStatusTransition.techLowTypes,
        this.techLowTypeRepository,
        'workflowStatusTransitions',
      ),
      handleManyToManyRelation(
        legalPersonIds,
        workflowStatusTransition.legalPersons,
        this.legalPersonRepository,
        'workflowStatusTransitions',
      ),
      handleOneToManyRelation(
        initialWorkflowStatusId,
        workflowStatusTransition.initialWorkflowStatus,
        this.workflowStatusRepository,
        'initialWorkflowStatus',
        'initialWorkflowStatusTransitions',
      ),
      handleOneToManyRelation(
        finalWorkflowStatusId,
        workflowStatusTransition.finalWorkflowStatus,
        this.workflowStatusRepository,
        'finalWorkflowStatus',
        'finalWorkflowStatusTransitions',
      ),
    ]);

    await this.workflowStatusTransitionRepository.save(
      workflowStatusTransition,
    );

    return true;

    // if (techLowTypeIds) {
    //   if (
    //     !workflowStatusTransition.techLowTypes ||
    //     workflowStatusTransition.techLowTypes.length == 0
    //   ) {
    //     workflowStatusTransition.techLowTypes = [];
    //   }

    //   for (const techLowTypeId of techLowTypeIds) {
    //     const techEntity: TechLowType =
    //       await this.techLowTypeRepository.findOne({
    //         where: { id: techLowTypeId },
    //       });
    //     if (techEntity) {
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

    // if (legalPersonIds) {
    //   for (const legalPersonId of legalPersonIds) {
    //     const legalPersonEntity: LegalPerson =
    //       await this.legalPersonRepository.findOne({
    //         where: { id: legalPersonId },
    //       });
    //     if (legalPersonEntity) {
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

    //     await this.workflowStatusRepository.save(finalWFStatus);
    //   }
    // }

    // await this.workflowStatusTransitionRepository.save(
    //   workflowStatusTransition,
    // );

    //return true;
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

  private async createTransition(
    transactionManager: EntityManager,
    input: CreateWorkflowStatusTransitionInput,
  ) {
    const workflowStatusTransition: WorkflowStatusTransition =
      new WorkflowStatusTransition();

    if (input.initialWorkflowStatusId) {
      const initWFStatus: WorkflowStatus = await transactionManager.findOne(
        WorkflowStatus,
        {
          where: { id: input.initialWorkflowStatusId },
        },
      );
      if (initWFStatus) {
        workflowStatusTransition.initialWorkflowStatus = initWFStatus;
      }
    }

    if (input.finalWorkflowStatusId) {
      const finalWFStatus: WorkflowStatus = await transactionManager.findOne(
        WorkflowStatus,
        {
          where: { id: input.finalWorkflowStatusId },
        },
      );
      if (finalWFStatus) {
        workflowStatusTransition.finalWorkflowStatus = finalWFStatus;
      }
    }

    if (input.techLowTypeIds) {
      workflowStatusTransition.techLowTypes = await transactionManager.findBy(
        TechLowType,
        { id: In(input.techLowTypeIds) },
      );
    }

    if (input.legalPersonIds) {
      workflowStatusTransition.legalPersons = await transactionManager.findBy(
        LegalPerson,
        { id: In(input.legalPersonIds) },
      );
    }

    return transactionManager.save(
      WorkflowStatusTransition,
      workflowStatusTransition,
    );
  }
}
