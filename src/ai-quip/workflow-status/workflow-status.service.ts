import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateWorkflowStatusInput } from './dto/create-workflow-status.input';
import { UpdateWorkflowStatusInput } from './dto/update-workflow-status.input';
import { WorkflowStatus } from './entities/workflow-status.entity';
import { DataSource } from 'typeorm';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { PaginationWorkflowStatusDto } from './dto/pagination-workflow-status.dto';

@Injectable()
export class WorkflowStatusService extends CrudServiceBase<WorkflowStatus> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(WorkflowStatus));
  }

  async create(
    createWorkflowStatusInput: CreateWorkflowStatusInput,
  ): Promise<boolean> {
    return await this.connection.transaction(async (transactionManager) => {
      try {
        if (
          !createWorkflowStatusInput.name ||
          createWorkflowStatusInput.name.trim() == ''
        ) {
          throw new BadRequestException('El nombre no puede estar vacío.');
        }

        await transactionManager
          .getRepository(WorkflowStatus)
          .save(createWorkflowStatusInput);
        return true;
      } catch (e) {
        console.log('Error en la transacción: ', e);
        return false;
      }
    });
  }

  async findAll(): Promise<WorkflowStatus[]> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(WorkflowStatus).find();
    });
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<PaginationWorkflowStatusDto> {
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
        .getRepository(WorkflowStatus)
        .createQueryBuilder('workflowStatus'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<WorkflowStatus> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(WorkflowStatus)
        .findOneOrFail({ where: { id: id } });
    });
  }

  async findOneByTypeId(typeId: number): Promise<WorkflowStatus> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(WorkflowStatus)
        .findOneOrFail({ where: { typeId: typeId } });
    });
  }

  async update(
    updateWorkflowStatusInput: UpdateWorkflowStatusInput,
  ): Promise<boolean> {
    return await this.connection.transaction(async (transactionManager) => {
      try {
        await transactionManager
          .getRepository(WorkflowStatus)
          .save(updateWorkflowStatusInput);
        return true;
      } catch (e) {
        console.log('Error en la transacción: ', e);
        return false;
      }
    });
  }

  async remove(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);
    let leftId: WorkflowStatus[] = await this.findByIds(ids, true);

    leftId = this.excludeWithRelations(leftId, [
      'initialWorkflowStatusTransitions',
      'finalWorkflowStatusTransitions',
    ]);

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(WorkflowStatus)
      .delete(leftId.map((data) => data.id));
    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }
}
