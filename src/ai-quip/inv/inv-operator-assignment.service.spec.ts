import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';

describe('InvOperatorAssignmentService', () => {
  let service: InvOperatorAssignmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvOperatorAssignmentService,
        { provide: getRepositoryToken(InvOperatorAssignment), useValue: {} },
      ],
    }).compile();

    service = module.get<InvOperatorAssignmentService>(
      InvOperatorAssignmentService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
