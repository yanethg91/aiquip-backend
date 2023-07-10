import { Test, TestingModule } from '@nestjs/testing';
import { DowngradeComponentStateService } from './downgrade-component-state.service';

describe('DowngradeComponentStateService', () => {
  let service: DowngradeComponentStateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DowngradeComponentStateService],
    }).compile();

    service = module.get<DowngradeComponentStateService>(
      DowngradeComponentStateService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
