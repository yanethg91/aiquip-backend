import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentGroupService } from './equipment-group.service';

describe('EquipmentGroupService', () => {
  let service: EquipmentGroupService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EquipmentGroupService],
    }).compile();

    service = module.get<EquipmentGroupService>(EquipmentGroupService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
