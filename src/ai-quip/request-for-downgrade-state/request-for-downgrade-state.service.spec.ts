import { Test, TestingModule } from '@nestjs/testing';
import { RequestForDowngradeStateService } from './request-for-downgrade-state.service';

describe('RequestForDowngradeStateService', () => {
  let service: RequestForDowngradeStateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestForDowngradeStateService],
    }).compile();

    service = module.get<RequestForDowngradeStateService>(
      RequestForDowngradeStateService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
