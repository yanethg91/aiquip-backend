import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';

describe('InvDecommissioningRequestService', () => {
  let service: InvDecommissioningRequestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningRequestService,
        {
          provide: getRepositoryToken(InvDecommissioningRequest),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<InvDecommissioningRequestService>(
      InvDecommissioningRequestService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
