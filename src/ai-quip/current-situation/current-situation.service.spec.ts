import { Test, TestingModule } from '@nestjs/testing';
import { CurrentSituationService } from './current-situation.service';

describe('CurrentSituationService', () => {
  let service: CurrentSituationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CurrentSituationService],
    }).compile();

    service = module.get<CurrentSituationService>(CurrentSituationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
