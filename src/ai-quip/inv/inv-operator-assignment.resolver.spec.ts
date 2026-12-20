import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { InvOperatorAssignmentResolver } from './inv-operator-assignment.resolver';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';

describe('InvOperatorAssignmentResolver', () => {
  let resolver: InvOperatorAssignmentResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvOperatorAssignmentResolver,
        InvOperatorAssignmentService,
        { provide: getRepositoryToken(InvOperatorAssignment), useValue: {} },
        { provide: Reflector, useValue: { get: () => undefined } },
        { provide: ConfigService, useValue: { get: () => undefined } },
      ],
    }).compile();

    resolver = module.get<InvOperatorAssignmentResolver>(
      InvOperatorAssignmentResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
