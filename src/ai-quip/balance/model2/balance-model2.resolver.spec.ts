import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { BalanceModel2Resolver } from './balance-model2.resolver';
import { BalanceModel2Service } from './balance-model2.service';
import { BalanceModel2 } from './entities/balance-model2.entity';

describe('BalanceModel2Resolver', () => {
  let resolver: BalanceModel2Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceModel2Resolver,
        BalanceModel2Service,
        { provide: getRepositoryToken(BalanceModel2), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<BalanceModel2Resolver>(BalanceModel2Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
