import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AnalysisC37Service } from './analysis-c37.service';
import { AnalysisC37 } from './entities/analysis-c37.entity';

describe('AnalysisC37Service', () => {
  let service: AnalysisC37Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC37Service,
        { provide: getRepositoryToken(AnalysisC37), useValue: {} },
      ],
    }).compile();

    service = module.get<AnalysisC37Service>(AnalysisC37Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
