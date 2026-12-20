import { Test, TestingModule } from '@nestjs/testing';
import { Mtp42Service } from './mtp4-2.service';

describe('Mtp42Service', () => {
  let service: Mtp42Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp42Service],
    }).compile();

    service = module.get<Mtp42Service>(Mtp42Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
