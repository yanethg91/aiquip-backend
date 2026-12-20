import { Test, TestingModule } from '@nestjs/testing';
import { Mtp11Resolver } from './mtp11.resolver';
import { Mtp11Service } from './mtp11.service';

describe('Mtp11Resolver', () => {
  let resolver: Mtp11Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp11Resolver, Mtp11Service],
    }).compile();

    resolver = module.get<Mtp11Resolver>(Mtp11Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
