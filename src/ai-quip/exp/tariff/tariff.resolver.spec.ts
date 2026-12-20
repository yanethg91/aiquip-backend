import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { TariffResolver } from './tariff.resolver';
import { TariffService } from './tariff.service';
import { Tariff } from './entities/tariff.entity';

describe('TariffResolver', () => {
  let resolver: TariffResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TariffResolver,
        TariffService,
        { provide: getRepositoryToken(Tariff), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<TariffResolver>(TariffResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
