import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProductionC33Service } from './production-c33.service';
import { ProductionC33 } from './entities/production-c33.entity';

describe('ProductionC33Service', () => {
  let service: ProductionC33Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductionC33Service,
        { provide: getRepositoryToken(ProductionC33), useValue: {} },
      ],
    }).compile();

    service = module.get<ProductionC33Service>(ProductionC33Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
