import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { BalanceModel1Resolver } from './balance-model1.resolver';
import { BalanceModel1Service } from './balance-model1.service';
import { BalanceModel1 } from './entities/balance-model1.entity';
import { Equipment } from '../../equipment/entities/equipment.entity';

describe('BalanceModel1Resolver', () => {
  let resolver: BalanceModel1Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceModel1Resolver,
        BalanceModel1Service,
        { provide: getRepositoryToken(BalanceModel1), useValue: {} },
        { provide: getRepositoryToken(Equipment), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<BalanceModel1Resolver>(BalanceModel1Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
