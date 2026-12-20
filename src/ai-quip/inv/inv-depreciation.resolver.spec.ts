import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvDepreciationResolver } from './inv-depreciation.resolver';
import { InvDepreciationService } from './inv-depreciation.service';
import { InvDepreciation } from './entities/inv-depreciation.entity';

describe('InvDepreciationResolver', () => {
  let resolver: InvDepreciationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDepreciationResolver,
        InvDepreciationService,
        { provide: getRepositoryToken(InvDepreciation), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvDepreciationResolver>(InvDepreciationResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
