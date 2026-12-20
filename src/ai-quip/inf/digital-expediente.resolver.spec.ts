import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { DigitalExpedienteResolver } from './digital-expediente.resolver';
import { DigitalExpedienteService } from './digital-expediente.service';
import { DigitalExpediente } from './entities/digital-expediente.entity';

describe('DigitalExpedienteResolver', () => {
  let resolver: DigitalExpedienteResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DigitalExpedienteResolver,
        DigitalExpedienteService,
        { provide: getRepositoryToken(DigitalExpediente), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<DigitalExpedienteResolver>(DigitalExpedienteResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
