import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Form126_204Resolver } from './form-126-204.resolver';
import { Form126_204Service } from './form-126-204.service';
import { Form126_204 } from './entities/form-126-204.entity';

describe('Form126_204Resolver', () => {
  let resolver: Form126_204Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_204Resolver,
        Form126_204Service,
        { provide: getRepositoryToken(Form126_204), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<Form126_204Resolver>(Form126_204Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
