import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { HistoricalSeriesService } from './historical-series.service';
import { HistoricalSeries } from './entities/historical-series.entity';

describe('HistoricalSeriesService', () => {
  let service: HistoricalSeriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HistoricalSeriesService,
        { provide: getRepositoryToken(HistoricalSeries), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    service = module.get<HistoricalSeriesService>(HistoricalSeriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
