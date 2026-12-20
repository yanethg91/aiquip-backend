import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { BalanceC39Resolver } from './balance-c39.resolver';
import { BalanceC39Service } from './balance-c39.service';
import { BalanceC3901 } from './entities/balance-c39-01.entity';
import { BalanceC3902 } from './entities/balance-c39-02.entity';
import { BalanceC3903 } from './entities/balance-c39-03.entity';

describe('BalanceC39Resolver', () => {
  let resolver: BalanceC39Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceC39Resolver,
        BalanceC39Service,
        { provide: getRepositoryToken(BalanceC3901), useValue: {} },
        { provide: getRepositoryToken(BalanceC3902), useValue: {} },
        { provide: getRepositoryToken(BalanceC3903), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<BalanceC39Resolver>(BalanceC39Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
