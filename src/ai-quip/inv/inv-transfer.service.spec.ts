import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvTransferService } from './inv-transfer.service';
import { InvTransfer } from './entities/inv-transfer.entity';

describe('InvTransferService', () => {
  let service: InvTransferService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvTransferService,
        { provide: getRepositoryToken(InvTransfer), useValue: {} },
      ],
    }).compile();

    service = module.get<InvTransferService>(InvTransferService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
