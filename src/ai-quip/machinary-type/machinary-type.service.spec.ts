import { Test, TestingModule } from '@nestjs/testing';
import { MachinaryTypeService } from './machinary-type.service';

describe('MachinaryTypeService', () => {
  let service: MachinaryTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MachinaryTypeService],
    }).compile();

    service = module.get<MachinaryTypeService>(MachinaryTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
