import { Test, TestingModule } from '@nestjs/testing';
import { Mtp6Resolver } from './mtp6.resolver';
import { Mtp6Service } from './mtp6.service';

describe('Mtp6Resolver', () => {
  let resolver: Mtp6Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp6Resolver, Mtp6Service],
    }).compile();

    resolver = module.get<Mtp6Resolver>(Mtp6Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
