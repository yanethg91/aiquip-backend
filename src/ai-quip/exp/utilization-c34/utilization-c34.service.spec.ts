import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UtilizationC34Service } from './utilization-c34.service';
import { UtilizationC34 } from './entities/utilization-c34.entity';

describe('UtilizationC34Service', () => {
  let service: UtilizationC34Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UtilizationC34Service,
        { provide: getRepositoryToken(UtilizationC34), useValue: {} },
      ],
    }).compile();

    service = module.get<UtilizationC34Service>(UtilizationC34Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
