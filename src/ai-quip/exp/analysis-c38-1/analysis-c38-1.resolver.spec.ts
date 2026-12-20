import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AnalysisC38_1Resolver } from './analysis-c38-1.resolver';
import { AnalysisC38_1Service } from './analysis-c38-1.service';
import { AnalysisC38_1 } from './entities/analysis-c38-1.entity';

describe('AnalysisC38_1Resolver', () => {
  let resolver: AnalysisC38_1Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC38_1Resolver,
        AnalysisC38_1Service,
        { provide: getRepositoryToken(AnalysisC38_1), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<AnalysisC38_1Resolver>(AnalysisC38_1Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
