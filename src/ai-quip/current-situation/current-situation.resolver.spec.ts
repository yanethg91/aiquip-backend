import { Test, TestingModule } from '@nestjs/testing';
import { CurrentSituationResolver } from './current-situation.resolver';
import { CurrentSituationService } from './current-situation.service';

describe('CurrentSituationResolver', () => {
  let resolver: CurrentSituationResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CurrentSituationResolver, CurrentSituationService],
    }).compile();

    resolver = module.get<CurrentSituationResolver>(CurrentSituationResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
