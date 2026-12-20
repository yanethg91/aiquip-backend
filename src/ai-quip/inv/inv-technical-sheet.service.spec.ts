import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';

describe('InvTechnicalSheetService', () => {
  let service: InvTechnicalSheetService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvTechnicalSheetService,
        { provide: getRepositoryToken(InvTechnicalSheet), useValue: {} },
      ],
    }).compile();

    service = module.get<InvTechnicalSheetService>(InvTechnicalSheetService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
