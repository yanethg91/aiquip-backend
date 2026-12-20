import { Test, TestingModule } from '@nestjs/testing';
import { Mtp9Resolver } from './mtp9.resolver';
import { Mtp9Service } from './mtp9.service';

describe('Mtp9Resolver', () => {
  let resolver: Mtp9Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp9Resolver, Mtp9Service],
    }).compile();

    resolver = module.get<Mtp9Resolver>(Mtp9Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
