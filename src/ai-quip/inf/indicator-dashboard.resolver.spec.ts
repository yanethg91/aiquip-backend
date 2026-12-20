import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { IndicatorDashboardResolver } from './indicator-dashboard.resolver';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';

describe('IndicatorDashboardResolver', () => {
  let resolver: IndicatorDashboardResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IndicatorDashboardResolver,
        IndicatorDashboardService,
        { provide: getRepositoryToken(IndicatorDashboard), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<IndicatorDashboardResolver>(
      IndicatorDashboardResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
