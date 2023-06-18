import { Test, TestingModule } from '@nestjs/testing';
import { DowngradeComponentService } from './downgrade-component.service';

describe('DowngradeComponentService', () => {
  let service: DowngradeComponentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DowngradeComponentService],
    }).compile();

    service = module.get<DowngradeComponentService>(DowngradeComponentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
