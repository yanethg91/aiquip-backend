import { Test, TestingModule } from '@nestjs/testing';
import { LegalPersonTypeService } from './legal-person-type.service';

describe('LegalPersonTypeService', () => {
  let service: LegalPersonTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegalPersonTypeService],
    }).compile();

    service = module.get<LegalPersonTypeService>(LegalPersonTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
