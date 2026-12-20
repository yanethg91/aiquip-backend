import { Test, TestingModule } from '@nestjs/testing';
import { Mtp5Service } from './mtp5.service';

describe('Mtp5Service', () => {
  let service: Mtp5Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp5Service],
    }).compile();

    service = module.get<Mtp5Service>(Mtp5Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
