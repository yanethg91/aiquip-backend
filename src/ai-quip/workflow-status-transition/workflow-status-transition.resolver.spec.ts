import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowStatusTransitionResolver } from './workflow-status-transition.resolver';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';

describe('WorkflowStatusTransitionResolver', () => {
  let resolver: WorkflowStatusTransitionResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkflowStatusTransitionResolver,
        WorkflowStatusTransitionService,
      ],
    }).compile();

    resolver = module.get<WorkflowStatusTransitionResolver>(
      WorkflowStatusTransitionResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
