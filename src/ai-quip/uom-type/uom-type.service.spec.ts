import { Test, TestingModule } from '@nestjs/testing';
import { UomTypeService } from './uom-type.service';

describe('UomTypeService', () => {
  let service: UomTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UomTypeService],
    }).compile();

    service = module.get<UomTypeService>(UomTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
