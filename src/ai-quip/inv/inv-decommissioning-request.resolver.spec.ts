import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvDecommissioningRequestResolver } from './inv-decommissioning-request.resolver';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';

describe('InvDecommissioningRequestResolver', () => {
  let resolver: InvDecommissioningRequestResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningRequestResolver,
        InvDecommissioningRequestService,
        {
          provide: getRepositoryToken(InvDecommissioningRequest),
          useValue: {},
        },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvDecommissioningRequestResolver>(
      InvDecommissioningRequestResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
