import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentClassifierService } from './equipment-classifier.service';

describe('EquipmentClassifierService', () => {
  let service: EquipmentClassifierService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EquipmentClassifierService],
    }).compile();

    service = module.get<EquipmentClassifierService>(
      EquipmentClassifierService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
