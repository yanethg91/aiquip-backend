import { Inject, Injectable } from '@nestjs/common';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { WorkflowStatusTransition } from './entities/workflow-status-transition.entity';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { PaginationWorkflowStatusTransitionDto } from './dto/pagination-workflow-status-transition.dto';

@Injectable()
export class WorkflowStatusTransitionService extends CrudServiceBase<WorkflowStatusTransition> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(WorkflowStatusTransition));
  }

  create(
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ) {
    return 'This action adds a new workflowStatusTransition';
  }

  findAll() {
    return `This action returns all workflowStatusTransition`;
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
      this.connection
        .getRepository(WorkflowStatusTransition)
        .createQueryBuilder('workflowStatusTransition'),
      orSearchFields,
      select,
      reports,
    );
  }

  findOne(id: string) {
    return `This action returns a #${id} workflowStatusTransition`;
  }

  update(
    updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput,
  ) {
    return true;
  }

  remove(id: string) {
    return `This action removes a #${id} workflowStatusTransition`;
  }
}
