import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';

describe('WorkflowStatusTransitionService', () => {
  let service: WorkflowStatusTransitionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkflowStatusTransitionService],
    }).compile();

    service = module.get<WorkflowStatusTransitionService>(
      WorkflowStatusTransitionService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
