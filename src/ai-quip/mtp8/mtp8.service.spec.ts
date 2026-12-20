import { Test, TestingModule } from '@nestjs/testing';
import { Mtp8Service } from './mtp8.service';

describe('Mtp8Service', () => {
  let service: Mtp8Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp8Service],
    }).compile();

    service = module.get<Mtp8Service>(Mtp8Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
