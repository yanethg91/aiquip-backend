import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { BalanceValidationResolver } from './balance-validation.resolver';
import { BalanceValidationService } from './balance-validation.service';
import { BalanceValidation } from './entities/balance-validation.entity';
import { BalanceModel1 } from '../model1/entities/balance-model1.entity';
import { BalanceModel2 } from '../model2/entities/balance-model2.entity';

describe('BalanceValidationResolver', () => {
  let resolver: BalanceValidationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceValidationResolver,
        BalanceValidationService,
        { provide: getRepositoryToken(BalanceValidation), useValue: {} },
        { provide: getRepositoryToken(BalanceModel1), useValue: {} },
        { provide: getRepositoryToken(BalanceModel2), useValue: {} },
        { provide: 'automapper:nestjs:default', useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<BalanceValidationResolver>(BalanceValidationResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
