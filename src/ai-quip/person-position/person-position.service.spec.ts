import { Test, TestingModule } from '@nestjs/testing';
import { PersonPositionService } from './person-position.service';

describe('PersonPositionService', () => {
  let service: PersonPositionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PersonPositionService],
    }).compile();

    service = module.get<PersonPositionService>(PersonPositionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
