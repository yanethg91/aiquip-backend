import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvTransferResolver } from './inv-transfer.resolver';
import { InvTransferService } from './inv-transfer.service';
import { InvTransfer } from './entities/inv-transfer.entity';

describe('InvTransferResolver', () => {
  let resolver: InvTransferResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvTransferResolver,
        InvTransferService,
        { provide: getRepositoryToken(InvTransfer), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvTransferResolver>(InvTransferResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
