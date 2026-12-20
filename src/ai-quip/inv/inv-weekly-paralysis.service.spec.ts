import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';

describe('InvWeeklyParalysisService', () => {
  let service: InvWeeklyParalysisService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvWeeklyParalysisService,
        { provide: getRepositoryToken(InvWeeklyParalysis), useValue: {} },
      ],
    }).compile();

    service = module.get<InvWeeklyParalysisService>(InvWeeklyParalysisService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
