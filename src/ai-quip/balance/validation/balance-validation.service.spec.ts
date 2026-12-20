import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BalanceValidationService } from './balance-validation.service';
import { BalanceValidation } from './entities/balance-validation.entity';
import { BalanceModel1 } from '../model1/entities/balance-model1.entity';
import { BalanceModel2 } from '../model2/entities/balance-model2.entity';

describe('BalanceValidationService', () => {
  let service: BalanceValidationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceValidationService,
        { provide: getRepositoryToken(BalanceValidation), useValue: {} },
        { provide: getRepositoryToken(BalanceModel1), useValue: {} },
        { provide: getRepositoryToken(BalanceModel2), useValue: {} },
        { provide: 'automapper:nestjs:default', useValue: {} },
      ],
    }).compile();

    service = module.get<BalanceValidationService>(BalanceValidationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
