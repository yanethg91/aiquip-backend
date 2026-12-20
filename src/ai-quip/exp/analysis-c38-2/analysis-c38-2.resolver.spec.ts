import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AnalysisC38_2Resolver } from './analysis-c38-2.resolver';
import { AnalysisC38_2Service } from './analysis-c38-2.service';
import { AnalysisC38_2 } from './entities/analysis-c38-2.entity';

describe('AnalysisC38_2Resolver', () => {
  let resolver: AnalysisC38_2Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC38_2Resolver,
        AnalysisC38_2Service,
        { provide: getRepositoryToken(AnalysisC38_2), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<AnalysisC38_2Resolver>(AnalysisC38_2Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
