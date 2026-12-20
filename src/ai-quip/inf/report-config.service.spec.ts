import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ReportConfigService } from './report-config.service';
import { ReportConfig } from './entities/report-config.entity';

describe('ReportConfigService', () => {
  let service: ReportConfigService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportConfigService,
        { provide: getRepositoryToken(ReportConfig), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    service = module.get<ReportConfigService>(ReportConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
