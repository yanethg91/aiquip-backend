import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TariffService } from './tariff.service';
import { Tariff } from './entities/tariff.entity';

describe('TariffService', () => {
  let service: TariffService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TariffService,
        { provide: getRepositoryToken(Tariff), useValue: {} },
      ],
    }).compile();

    service = module.get<TariffService>(TariffService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
