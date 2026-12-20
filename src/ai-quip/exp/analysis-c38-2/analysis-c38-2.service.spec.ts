import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AnalysisC38_2Service } from './analysis-c38-2.service';
import { AnalysisC38_2 } from './entities/analysis-c38-2.entity';

describe('AnalysisC38_2Service', () => {
  let service: AnalysisC38_2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnalysisC38_2Service,
        { provide: getRepositoryToken(AnalysisC38_2), useValue: {} },
      ],
    }).compile();

    service = module.get<AnalysisC38_2Service>(AnalysisC38_2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
