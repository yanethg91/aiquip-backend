import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { TireBatteryResolver } from './tire-battery.resolver';
import { TireBatteryService } from './tire-battery.service';
import { TireBattery } from './entities/tire-battery.entity';

describe('TireBatteryResolver', () => {
  let resolver: TireBatteryResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TireBatteryResolver,
        TireBatteryService,
        { provide: getRepositoryToken(TireBattery), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<TireBatteryResolver>(TireBatteryResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
