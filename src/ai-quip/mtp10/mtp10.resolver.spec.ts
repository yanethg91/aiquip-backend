import { Test, TestingModule } from '@nestjs/testing';
import { Mtp10Resolver } from './mtp10.resolver';
import { Mtp10Service } from './mtp10.service';

describe('Mtp10Resolver', () => {
  let resolver: Mtp10Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp10Resolver, Mtp10Service],
    }).compile();

    resolver = module.get<Mtp10Resolver>(Mtp10Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
