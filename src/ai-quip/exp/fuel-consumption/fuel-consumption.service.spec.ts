import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FuelConsumptionService } from './fuel-consumption.service';
import { FuelConsumption } from './entities/fuel-consumption.entity';

describe('FuelConsumptionService', () => {
  let service: FuelConsumptionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FuelConsumptionService,
        { provide: getRepositoryToken(FuelConsumption), useValue: {} },
      ],
    }).compile();

    service = module.get<FuelConsumptionService>(FuelConsumptionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
