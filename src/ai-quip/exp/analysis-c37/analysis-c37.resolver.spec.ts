import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AnalysisC37Resolver } from './analysis-c37.resolver';
import { AnalysisC37Service } from './analysis-c37.service';
import { AnalysisC37 } from './entities/analysis-c37.entity';

describe('AnalysisC37Resolver', () => {
  let resolver: AnalysisC37Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC37Resolver,
        AnalysisC37Service,
        { provide: getRepositoryToken(AnalysisC37), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<AnalysisC37Resolver>(AnalysisC37Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
