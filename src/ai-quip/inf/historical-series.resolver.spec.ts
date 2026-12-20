import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { HistoricalSeriesResolver } from './historical-series.resolver';
import { HistoricalSeriesService } from './historical-series.service';
import { HistoricalSeries } from './entities/historical-series.entity';

describe('HistoricalSeriesResolver', () => {
  let resolver: HistoricalSeriesResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HistoricalSeriesResolver,
        HistoricalSeriesService,
        { provide: getRepositoryToken(HistoricalSeries), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<HistoricalSeriesResolver>(HistoricalSeriesResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
