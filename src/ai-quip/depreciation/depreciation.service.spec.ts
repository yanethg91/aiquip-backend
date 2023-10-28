import { Test, TestingModule } from '@nestjs/testing';
import { DepreciationService } from './depreciation.service';

describe('DepreciationService', () => {
  let service: DepreciationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DepreciationService],
    }).compile();

    service = module.get<DepreciationService>(DepreciationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
