import { Test, TestingModule } from '@nestjs/testing';
import { Mtp9Service } from './mtp9.service';

describe('Mtp9Service', () => {
  let service: Mtp9Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp9Service],
    }).compile();

    service = module.get<Mtp9Service>(Mtp9Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
