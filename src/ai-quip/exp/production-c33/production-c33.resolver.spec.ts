import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ProductionC33Resolver } from './production-c33.resolver';
import { ProductionC33Service } from './production-c33.service';
import { ProductionC33 } from './entities/production-c33.entity';

describe('ProductionC33Resolver', () => {
  let resolver: ProductionC33Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductionC33Resolver,
        ProductionC33Service,
        { provide: getRepositoryToken(ProductionC33), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<ProductionC33Resolver>(ProductionC33Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
