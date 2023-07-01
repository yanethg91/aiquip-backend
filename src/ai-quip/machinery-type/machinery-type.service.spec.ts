import { Test, TestingModule } from '@nestjs/testing';
import { MachineryTypeService } from './machinery-type.service';

describe('MachineryTypeService', () => {
  let service: MachineryTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MachineryTypeService],
    }).compile();

    service = module.get<MachineryTypeService>(MachineryTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
