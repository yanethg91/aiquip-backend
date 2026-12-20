import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { WorkOrderC32AResolver } from './work-order-c32a.resolver';
import { WorkOrderC32AService } from './work-order-c32a.service';
import { WorkOrderC32A } from './entities/work-order-c32a.entity';

describe('WorkOrderC32AResolver', () => {
  let resolver: WorkOrderC32AResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WorkOrderC32AResolver,
        WorkOrderC32AService,
        { provide: getRepositoryToken(WorkOrderC32A), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<WorkOrderC32AResolver>(WorkOrderC32AResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
