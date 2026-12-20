import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Form126_241Resolver } from './form-126-241.resolver';
import { Form126_241Service } from './form-126-241.service';
import { Form126_241 } from './entities/form-126-241.entity';

describe('Form126_241Resolver', () => {
  let resolver: Form126_241Resolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_241Resolver,
        Form126_241Service,
        { provide: getRepositoryToken(Form126_241), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<Form126_241Resolver>(Form126_241Resolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
