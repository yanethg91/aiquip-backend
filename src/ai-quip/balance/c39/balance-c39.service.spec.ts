import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BalanceC39Service } from './balance-c39.service';
import { BalanceC3901 } from './entities/balance-c39-01.entity';
import { BalanceC3902 } from './entities/balance-c39-02.entity';
import { BalanceC3903 } from './entities/balance-c39-03.entity';

describe('BalanceC39Service', () => {
  let service: BalanceC39Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BalanceC39Service,
        { provide: getRepositoryToken(BalanceC3901), useValue: {} },
        { provide: getRepositoryToken(BalanceC3902), useValue: {} },
        { provide: getRepositoryToken(BalanceC3903), useValue: {} },
      ],
    }).compile();

    service = module.get<BalanceC39Service>(BalanceC39Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
