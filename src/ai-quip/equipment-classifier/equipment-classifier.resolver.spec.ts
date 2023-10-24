import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentClassifierResolver } from './equipment-classifier.resolver';
import { EquipmentClassifierService } from './equipment-classifier.service';

describe('EquipmentClassifierResolver', () => {
  let resolver: EquipmentClassifierResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EquipmentClassifierResolver, EquipmentClassifierService],
    }).compile();

    resolver = module.get<EquipmentClassifierResolver>(
      EquipmentClassifierResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
