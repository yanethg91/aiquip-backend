import { Test, TestingModule } from '@nestjs/testing';
import { Mtp13Resolver } from './mtp13.resolver';
import { Mtp13Service } from './mtp13.service';

describe('Mtp13Resolver', () => {
  let resolver: Mtp13Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp13Resolver, Mtp13Service],
    }).compile();

    resolver = module.get<Mtp13Resolver>(Mtp13Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
