import { Test, TestingModule } from '@nestjs/testing';
import { TechnicalStateService } from './technical-state.service';

describe('TechnicalStateService', () => {
  let service: TechnicalStateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TechnicalStateService],
    }).compile();

    service = module.get<TechnicalStateService>(TechnicalStateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
