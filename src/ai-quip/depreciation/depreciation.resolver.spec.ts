import { Test, TestingModule } from '@nestjs/testing';
import { DepreciationResolver } from './depreciation.resolver';
import { DepreciationService } from './depreciation.service';

describe('DepreciationResolver', () => {
  let resolver: DepreciationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DepreciationResolver, DepreciationService],
    }).compile();

    resolver = module.get<DepreciationResolver>(DepreciationResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
