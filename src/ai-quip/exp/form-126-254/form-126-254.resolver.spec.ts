import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Form126_254Resolver } from './form-126-254.resolver';
import { Form126_254Service } from './form-126-254.service';
import { Form126_254 } from './entities/form-126-254.entity';

describe('Form126_254Resolver', () => {
  let resolver: Form126_254Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_254Resolver,
        Form126_254Service,
        { provide: getRepositoryToken(Form126_254), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<Form126_254Resolver>(Form126_254Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
