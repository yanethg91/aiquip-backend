import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';

describe('InvDecommissioningDocumentService', () => {
  let service: InvDecommissioningDocumentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvDecommissioningDocumentService,
        {
          provide: getRepositoryToken(InvDecommissioningDocument),
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<InvDecommissioningDocumentService>(
      InvDecommissioningDocumentService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
