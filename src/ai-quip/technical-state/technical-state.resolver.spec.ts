import { Test, TestingModule } from '@nestjs/testing';
import { TechnicalStateResolver } from './technical-state.resolver';
import { TechnicalStateService } from './technical-state.service';

describe('TechnicalStateResolver', () => {
  let resolver: TechnicalStateResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TechnicalStateResolver, TechnicalStateService],
    }).compile();

    resolver = module.get<TechnicalStateResolver>(TechnicalStateResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
