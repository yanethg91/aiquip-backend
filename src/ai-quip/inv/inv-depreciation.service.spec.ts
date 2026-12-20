import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvDepreciationService } from './inv-depreciation.service';
import { InvDepreciation } from './entities/inv-depreciation.entity';

describe('InvDepreciationService', () => {
  let service: InvDepreciationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDepreciationService,
        { provide: getRepositoryToken(InvDepreciation), useValue: {} },
      ],
    }).compile();

    service = module.get<InvDepreciationService>(InvDepreciationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
