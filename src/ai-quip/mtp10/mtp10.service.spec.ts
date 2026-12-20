import { Test, TestingModule } from '@nestjs/testing';
import { Mtp10Service } from './mtp10.service';

describe('Mtp10Service', () => {
  let service: Mtp10Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp10Service],
    }).compile();

    service = module.get<Mtp10Service>(Mtp10Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
