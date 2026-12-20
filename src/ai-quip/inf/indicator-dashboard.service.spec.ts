import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { IndicatorDashboard } from './entities/indicator-dashboard.entity';

describe('IndicatorDashboardService', () => {
  let service: IndicatorDashboardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IndicatorDashboardService,
        { provide: getRepositoryToken(IndicatorDashboard), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    service = module.get<IndicatorDashboardService>(IndicatorDashboardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
