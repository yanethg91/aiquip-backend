import { Test, TestingModule } from '@nestjs/testing';
import { RequestForDowngradeStateResolver } from './request-for-downgrade-state.resolver';
import { RequestForDowngradeStateService } from './request-for-downgrade-state.service';

describe('RequestForDowngradeStateResolver', () => {
  let resolver: RequestForDowngradeStateResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RequestForDowngradeStateResolver,
        RequestForDowngradeStateService,
      ],
    }).compile();

    resolver = module.get<RequestForDowngradeStateResolver>(
      RequestForDowngradeStateResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
