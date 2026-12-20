import { Test, TestingModule } from '@nestjs/testing';
import { Mtp11Service } from './mtp11.service';

describe('Mtp11Service', () => {
  let service: Mtp11Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp11Service],
    }).compile();

    service = module.get<Mtp11Service>(Mtp11Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
