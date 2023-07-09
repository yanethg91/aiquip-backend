import { Test, TestingModule } from '@nestjs/testing';
import { DowngradeComponentResolver } from './downgrade-component.resolver';
import { DowngradeComponentService } from './downgrade-component.service';

describe('DowngradeComponentResolver', () => {
  let resolver: DowngradeComponentResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DowngradeComponentResolver, DowngradeComponentService],
    }).compile();

    resolver = module.get<DowngradeComponentResolver>(
      DowngradeComponentResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
