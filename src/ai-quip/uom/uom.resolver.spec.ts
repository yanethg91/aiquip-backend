import { Test, TestingModule } from '@nestjs/testing';
import { UomResolver } from './uom.resolver';
import { UomService } from './uom.service';

describe('UomResolver', () => {
  let resolver: UomResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UomResolver, UomService],
    }).compile();

    resolver = module.get<UomResolver>(UomResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
