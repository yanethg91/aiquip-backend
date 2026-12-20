import { Test, TestingModule } from '@nestjs/testing';
import { Mtp42Resolver } from './mtp4-2.resolver';
import { Mtp42Service } from './mtp4-2.service';

describe('Mtp42Resolver', () => {
  let resolver: Mtp42Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp42Resolver, Mtp42Service],
    }).compile();

    resolver = module.get<Mtp42Resolver>(Mtp42Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
