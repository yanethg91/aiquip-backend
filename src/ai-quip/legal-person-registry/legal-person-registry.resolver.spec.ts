import { Test, TestingModule } from '@nestjs/testing';
import { LegalPersonRegistryResolver } from './legal-person-registry.resolver';
import { LegalPersonRegistryService } from './legal-person-registry.service';

describe('LegalPersonRegistryResolver', () => {
  let resolver: LegalPersonRegistryResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegalPersonRegistryResolver, LegalPersonRegistryService],
    }).compile();

    resolver = module.get<LegalPersonRegistryResolver>(
      LegalPersonRegistryResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
