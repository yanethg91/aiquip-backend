import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvComponentResolver } from './inv-component.resolver';
import { InvComponentService } from './inv-component.service';
import { InvComponent } from './entities/inv-component.entity';

describe('InvComponentResolver', () => {
  let resolver: InvComponentResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvComponentResolver,
        InvComponentService,
        { provide: getRepositoryToken(InvComponent), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvComponentResolver>(InvComponentResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
