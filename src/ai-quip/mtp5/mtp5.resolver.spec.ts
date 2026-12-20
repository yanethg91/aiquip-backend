import { Test, TestingModule } from '@nestjs/testing';
import { Mtp5Resolver } from './mtp5.resolver';
import { Mtp5Service } from './mtp5.service';

describe('Mtp5Resolver', () => {
  let resolver: Mtp5Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp5Resolver, Mtp5Service],
    }).compile();

    resolver = module.get<Mtp5Resolver>(Mtp5Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
