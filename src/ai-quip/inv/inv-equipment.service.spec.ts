import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvEquipmentService } from './inv-equipment.service';
import { InvEquipment } from './entities/inv-equipment.entity';

describe('InvEquipmentService', () => {
  let service: InvEquipmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvEquipmentService,
        { provide: getRepositoryToken(InvEquipment), useValue: {} },
      ],
    }).compile();

    service = module.get<InvEquipmentService>(InvEquipmentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
