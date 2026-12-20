import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvDecommissioningTransferRequestResolver } from './inv-decommissioning-transfer-request.resolver';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';

describe('InvDecommissioningTransferRequestResolver', () => {
  let resolver: InvDecommissioningTransferRequestResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningTransferRequestResolver,
        InvDecommissioningTransferRequestService,
        {
          provide: getRepositoryToken(InvDecommissioningTransferRequest),
          useValue: {},
        },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvDecommissioningTransferRequestResolver>(
      InvDecommissioningTransferRequestResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
