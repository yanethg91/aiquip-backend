import { Test, TestingModule } from '@nestjs/testing';
import { TransferDowngradeTypeService } from './transfer-downgrade-type.service';

describe('TransferDowngradeTypeService', () => {
  let service: TransferDowngradeTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransferDowngradeTypeService],
    }).compile();

    service = module.get<TransferDowngradeTypeService>(
      TransferDowngradeTypeService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
