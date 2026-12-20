import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvDecommissioningDocumentResolver } from './inv-decommissioning-document.resolver';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';

describe('InvDecommissioningDocumentResolver', () => {
  let resolver: InvDecommissioningDocumentResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningDocumentResolver,
        InvDecommissioningDocumentService,
        {
          provide: getRepositoryToken(InvDecommissioningDocument),
          useValue: {},
        },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvDecommissioningDocumentResolver>(
      InvDecommissioningDocumentResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
