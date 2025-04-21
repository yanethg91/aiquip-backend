import { Injectable } from '@nestjs/common';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';

@Injectable()
export class WorkflowStatusTransitionService {
  async create(createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput) {
    return 'This action adds a new workflowStatusTransition';
  }

  async findAll() {
    return `This action returns all workflowStatusTransition`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} workflowStatusTransition`;
  }

  async update(updateWorkflowStatusTransitionInput: UpdateWorkflowStatusTransitionInput) {
    return true;
  }

  async remove(id: string) {
    return `This action removes a #${id} workflowStatusTransition`;
  }
}
