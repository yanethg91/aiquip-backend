import { Test, TestingModule } from '@nestjs/testing';
import { PersonPositionResolver } from './person-position.resolver';
import { PersonPositionService } from './person-position.service';

describe('PersonPositionResolver', () => {
  let resolver: PersonPositionResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PersonPositionResolver, PersonPositionService],
    }).compile();

    resolver = module.get<PersonPositionResolver>(PersonPositionResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
