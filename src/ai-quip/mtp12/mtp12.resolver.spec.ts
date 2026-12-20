import { Test, TestingModule } from '@nestjs/testing';
import { Mtp12Resolver } from './mtp12.resolver';
import { Mtp12Service } from './mtp12.service';

describe('Mtp12Resolver', () => {
  let resolver: Mtp12Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp12Resolver, Mtp12Service],
    }).compile();

    resolver = module.get<Mtp12Resolver>(Mtp12Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
