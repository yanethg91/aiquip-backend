import { Test, TestingModule } from '@nestjs/testing';
import { DowngradeComponentStateResolver } from './downgrade-component-state.resolver';
import { DowngradeComponentStateService } from './downgrade-component-state.service';

describe('DowngradeComponentStateResolver', () => {
  let resolver: DowngradeComponentStateResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DowngradeComponentStateResolver,
        DowngradeComponentStateService,
      ],
    }).compile();

    resolver = module.get<DowngradeComponentStateResolver>(
      DowngradeComponentStateResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
