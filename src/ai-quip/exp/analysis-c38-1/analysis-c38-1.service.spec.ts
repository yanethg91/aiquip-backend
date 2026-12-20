import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AnalysisC38_1Service } from './analysis-c38-1.service';
import { AnalysisC38_1 } from './entities/analysis-c38-1.entity';

describe('AnalysisC38_1Service', () => {
  let service: AnalysisC38_1Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC38_1Service,
        { provide: getRepositoryToken(AnalysisC38_1), useValue: {} },
      ],
    }).compile();

    service = module.get<AnalysisC38_1Service>(AnalysisC38_1Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
