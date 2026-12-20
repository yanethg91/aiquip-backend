import { Test, TestingModule } from '@nestjs/testing';
import { Mtp8Resolver } from './mtp8.resolver';
import { Mtp8Service } from './mtp8.service';

describe('Mtp8Resolver', () => {
  let resolver: Mtp8Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp8Resolver, Mtp8Service],
    }).compile();

    resolver = module.get<Mtp8Resolver>(Mtp8Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
