import { Test, TestingModule } from '@nestjs/testing';
import { WorkflowStatusResolver } from './workflow-status.resolver';
import { WorkflowStatusService } from './workflow-status.service';

describe('WorkflowStatusResolver', () => {
  let resolver: WorkflowStatusResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorkflowStatusResolver, WorkflowStatusService],
    }).compile();

    resolver = module.get<WorkflowStatusResolver>(WorkflowStatusResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
