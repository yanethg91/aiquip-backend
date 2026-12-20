import { Test, TestingModule } from '@nestjs/testing';
import { Mtp6Service } from './mtp6.service';

describe('Mtp6Service', () => {
  let service: Mtp6Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp6Service],
    }).compile();

    service = module.get<Mtp6Service>(Mtp6Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
