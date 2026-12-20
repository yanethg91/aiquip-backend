import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ReportConfigResolver } from './report-config.resolver';
import { ReportConfigService } from './report-config.service';
import { ReportConfig } from './entities/report-config.entity';

describe('ReportConfigResolver', () => {
  let resolver: ReportConfigResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportConfigResolver,
        ReportConfigService,
        { provide: getRepositoryToken(ReportConfig), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<ReportConfigResolver>(ReportConfigResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
