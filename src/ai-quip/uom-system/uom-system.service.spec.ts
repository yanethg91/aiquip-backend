import { Test, TestingModule } from '@nestjs/testing';
import { UomSystemService } from './uom-system.service';

describe('UomSystemService', () => {
  let service: UomSystemService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UomSystemService],
    }).compile();

    service = module.get<UomSystemService>(UomSystemService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
