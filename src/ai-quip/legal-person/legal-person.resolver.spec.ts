import { Test, TestingModule } from '@nestjs/testing';
import { LegalPersonResolver } from './legal-person.resolver';
import { LegalPersonService } from './legal-person.service';

describe('LegalPersonResolver', () => {
  let resolver: LegalPersonResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LegalPersonResolver, LegalPersonService],
    }).compile();

    resolver = module.get<LegalPersonResolver>(LegalPersonResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
