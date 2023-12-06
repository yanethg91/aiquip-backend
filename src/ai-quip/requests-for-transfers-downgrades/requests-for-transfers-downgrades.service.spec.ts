import { Test, TestingModule } from '@nestjs/testing';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';

describe('RequestsForTransfersDowngradesService', () => {
  let service: RequestsForTransfersDowngradesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestsForTransfersDowngradesService],
    }).compile();

    service = module.get<RequestsForTransfersDowngradesService>(
      RequestsForTransfersDowngradesService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
