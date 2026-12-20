import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';

describe('InvDecommissioningTransferRequestService', () => {
  let service: InvDecommissioningTransferRequestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningTransferRequestService,
        {
          provide: getRepositoryToken(InvDecommissioningTransferRequest),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<InvDecommissioningTransferRequestService>(
      InvDecommissioningTransferRequestService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
