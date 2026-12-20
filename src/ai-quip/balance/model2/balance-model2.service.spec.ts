import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BalanceModel2Service } from './balance-model2.service';
import { BalanceModel2 } from './entities/balance-model2.entity';

describe('BalanceModel2Service', () => {
  let service: BalanceModel2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceModel2Service,
        { provide: getRepositoryToken(BalanceModel2), useValue: {} },
      ],
    }).compile();

    service = module.get<BalanceModel2Service>(BalanceModel2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
