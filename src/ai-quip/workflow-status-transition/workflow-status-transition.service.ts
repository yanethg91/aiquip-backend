import { Injectable } from '@nestjs/common';
import { CreateWorkflowStatusTransitionInput } from './dto/create-workflow-status-transition.input';
import { UpdateWorkflowStatusTransitionInput } from './dto/update-workflow-status-transition.input';

@Injectable()
export class WorkflowStatusTransitionService {
  create(
    createWorkflowStatusTransitionInput: CreateWorkflowStatusTransitionInput,
  ) {
    return 'This action adds a new workflowStatusTransition';
  }

  findAll() {
    return `This action returns all workflowStatusTransition`;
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
