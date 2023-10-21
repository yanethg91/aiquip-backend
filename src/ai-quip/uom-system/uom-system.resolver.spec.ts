import { Test, TestingModule } from '@nestjs/testing';
import { UomSystemResolver } from './uom-system.resolver';
import { UomSystemService } from './uom-system.service';

describe('UomSystemResolver', () => {
  let resolver: UomSystemResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UomSystemResolver, UomSystemService],
    }).compile();

    resolver = module.get<UomSystemResolver>(UomSystemResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
