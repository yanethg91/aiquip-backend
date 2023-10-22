import { Test, TestingModule } from '@nestjs/testing';
import { LegalPersonRegistryService } from './legal-person-registry.service';

describe('LegalPersonRegistryService', () => {
  let service: LegalPersonRegistryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegalPersonRegistryService],
    }).compile();

    service = module.get<LegalPersonRegistryService>(
      LegalPersonRegistryService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
