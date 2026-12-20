import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { FuelConsumptionResolver } from './fuel-consumption.resolver';
import { FuelConsumptionService } from './fuel-consumption.service';
import { FuelConsumption } from './entities/fuel-consumption.entity';

describe('FuelConsumptionResolver', () => {
  let resolver: FuelConsumptionResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FuelConsumptionResolver,
        FuelConsumptionService,
        { provide: getRepositoryToken(FuelConsumption), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<FuelConsumptionResolver>(FuelConsumptionResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
