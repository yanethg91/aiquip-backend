import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BalanceModel1Service } from './balance-model1.service';
import { BalanceModel1 } from './entities/balance-model1.entity';
import { Equipment } from '../../equipment/entities/equipment.entity';

describe('BalanceModel1Service', () => {
  let service: BalanceModel1Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceModel1Service,
        { provide: getRepositoryToken(BalanceModel1), useValue: {} },
        { provide: getRepositoryToken(Equipment), useValue: {} },
      ],
    }).compile();

    service = module.get<BalanceModel1Service>(BalanceModel1Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
