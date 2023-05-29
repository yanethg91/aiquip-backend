import { Test, TestingModule } from '@nestjs/testing';
import { EquipmentTypeResolver } from './equipment-type.resolver';
import { EquipmentTypeService } from './equipment-type.service';

describe('EquipmentTypeResolver', () => {
  let resolver: EquipmentTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EquipmentTypeResolver, EquipmentTypeService],
    }).compile();

    resolver = module.get<EquipmentTypeResolver>(EquipmentTypeResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
