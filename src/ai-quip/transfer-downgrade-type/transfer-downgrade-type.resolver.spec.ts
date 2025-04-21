import { Test, TestingModule } from '@nestjs/testing';
import { TransferDowngradeTypeResolver } from './transfer-downgrade-type.resolver';
import { TransferDowngradeTypeService } from './transfer-downgrade-type.service';

describe('TransferDowngradeTypeResolver', () => {
  let resolver: TransferDowngradeTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransferDowngradeTypeResolver, TransferDowngradeTypeService],
    }).compile();

    resolver = module.get<TransferDowngradeTypeResolver>(
      TransferDowngradeTypeResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
