import { Test, TestingModule } from '@nestjs/testing';
import { Mtp13Service } from './mtp13.service';

describe('Mtp13Service', () => {
  let service: Mtp13Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Mtp13Service],
    }).compile();

    service = module.get<Mtp13Service>(Mtp13Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
