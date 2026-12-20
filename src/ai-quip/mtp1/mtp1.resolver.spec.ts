import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DEFAULT_MAPPER_TOKEN } from '@automapper/nestjs';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Mtp1Resolver } from './mtp1.resolver';
import { Mtp1Service } from './mtp1.service';
import { Mtp1AnnualPlan } from './entities/mtp1.entity';

describe('Mtp1Resolver', () => {
  let resolver: Mtp1Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Mtp1Resolver,
        Mtp1Service,
        { provide: getRepositoryToken(Mtp1AnnualPlan), useValue: {} },
        {
          provide: DEFAULT_MAPPER_TOKEN,
          useValue: { map: () => ({}), mapArray: () => [] },
        },
        { provide: ConfigService, useValue: { get: () => undefined } },
        { provide: Reflector, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<Mtp1Resolver>(Mtp1Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
