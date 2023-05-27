import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentGroupResolver } from './equipment-group.resolver';
import { EquipmentGroupService } from './equipment-group.service';

describe('EquipmentGroupResolver', () => {
  let resolver: EquipmentGroupResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EquipmentGroupResolver, EquipmentGroupService],
    }).compile();

    resolver = module.get<EquipmentGroupResolver>(EquipmentGroupResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
