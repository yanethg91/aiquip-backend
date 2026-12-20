import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { NotificationResolver } from './notification.resolver';
import { NotificationService } from './notification.service';
import { Notification } from './entities/notification.entity';

describe('NotificationResolver', () => {
  let resolver: NotificationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationResolver,
        NotificationService,
        { provide: getRepositoryToken(Notification), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<NotificationResolver>(NotificationResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
