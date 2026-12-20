import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvTechnicalSheetResolver } from './inv-technical-sheet.resolver';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';

describe('InvTechnicalSheetResolver', () => {
  let resolver: InvTechnicalSheetResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvTechnicalSheetResolver,
        InvTechnicalSheetService,
        { provide: getRepositoryToken(InvTechnicalSheet), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvTechnicalSheetResolver>(InvTechnicalSheetResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
