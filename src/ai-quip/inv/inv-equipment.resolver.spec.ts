import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvEquipmentResolver } from './inv-equipment.resolver';
import { InvEquipmentService } from './inv-equipment.service';
import { InvEquipment } from './entities/inv-equipment.entity';

describe('InvEquipmentResolver', () => {
  let resolver: InvEquipmentResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvEquipmentResolver,
        InvEquipmentService,
        { provide: getRepositoryToken(InvEquipment), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvEquipmentResolver>(InvEquipmentResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
