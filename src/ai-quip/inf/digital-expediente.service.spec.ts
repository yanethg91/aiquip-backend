import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { DigitalExpedienteService } from './digital-expediente.service';
import { DigitalExpediente } from './entities/digital-expediente.entity';

describe('DigitalExpedienteService', () => {
  let service: DigitalExpedienteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DigitalExpedienteService,
        { provide: getRepositoryToken(DigitalExpediente), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    service = module.get<DigitalExpedienteService>(DigitalExpedienteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
