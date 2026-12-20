import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { WorkOrderC32AService } from './work-order-c32a.service';
import { WorkOrderC32A } from './entities/work-order-c32a.entity';

describe('WorkOrderC32AService', () => {
  let service: WorkOrderC32AService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkOrderC32AService,
        { provide: getRepositoryToken(WorkOrderC32A), useValue: {} },
      ],
    }).compile();

    service = module.get<WorkOrderC32AService>(WorkOrderC32AService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
