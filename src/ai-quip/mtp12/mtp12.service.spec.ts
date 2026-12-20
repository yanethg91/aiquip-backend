import { Test, TestingModule } from '@nestjs/testing';
import { Mtp12Service } from './mtp12.service';

describe('Mtp12Service', () => {
  let service: Mtp12Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp12Service],
    }).compile();

    service = module.get<Mtp12Service>(Mtp12Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
