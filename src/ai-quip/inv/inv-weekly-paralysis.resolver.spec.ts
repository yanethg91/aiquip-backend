import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvWeeklyParalysisResolver } from './inv-weekly-paralysis.resolver';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';

describe('InvWeeklyParalysisResolver', () => {
  let resolver: InvWeeklyParalysisResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvWeeklyParalysisResolver,
        InvWeeklyParalysisService,
        { provide: getRepositoryToken(InvWeeklyParalysis), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvWeeklyParalysisResolver>(
      InvWeeklyParalysisResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
