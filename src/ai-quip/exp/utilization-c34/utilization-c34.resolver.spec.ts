import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { UtilizationC34Resolver } from './utilization-c34.resolver';
import { UtilizationC34Service } from './utilization-c34.service';
import { UtilizationC34 } from './entities/utilization-c34.entity';

describe('UtilizationC34Resolver', () => {
  let resolver: UtilizationC34Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UtilizationC34Resolver,
        UtilizationC34Service,
        { provide: getRepositoryToken(UtilizationC34), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<UtilizationC34Resolver>(UtilizationC34Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
