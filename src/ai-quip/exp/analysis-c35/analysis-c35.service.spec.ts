import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AnalysisC35Service } from './analysis-c35.service';
import { AnalysisC35 } from './entities/analysis-c35.entity';

describe('AnalysisC35Service', () => {
  let service: AnalysisC35Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC35Service,
        { provide: getRepositoryToken(AnalysisC35), useValue: {} },
      ],
    }).compile();

    service = module.get<AnalysisC35Service>(AnalysisC35Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
