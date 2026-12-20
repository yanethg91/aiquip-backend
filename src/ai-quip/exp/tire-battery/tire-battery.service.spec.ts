import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TireBatteryService } from './tire-battery.service';
import { TireBattery } from './entities/tire-battery.entity';

describe('TireBatteryService', () => {
  let service: TireBatteryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TireBatteryService,
        { provide: getRepositoryToken(TireBattery), useValue: {} },
      ],
    }).compile();

    service = module.get<TireBatteryService>(TireBatteryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
