import { Test, TestingModule } from '@nestjs/testing';
import { LegalPersonTypeResolver } from './legal-person-type.resolver';
import { LegalPersonTypeService } from './legal-person-type.service';

describe('LegalPersonTypeResolver', () => {
  let resolver: LegalPersonTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegalPersonTypeResolver, LegalPersonTypeService],
    }).compile();

    resolver = module.get<LegalPersonTypeResolver>(LegalPersonTypeResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
