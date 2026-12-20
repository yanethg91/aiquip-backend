import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AnalysisC35Resolver } from './analysis-c35.resolver';
import { AnalysisC35Service } from './analysis-c35.service';
import { AnalysisC35 } from './entities/analysis-c35.entity';

describe('AnalysisC35Resolver', () => {
  let resolver: AnalysisC35Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC35Resolver,
        AnalysisC35Service,
        { provide: getRepositoryToken(AnalysisC35), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<AnalysisC35Resolver>(AnalysisC35Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
