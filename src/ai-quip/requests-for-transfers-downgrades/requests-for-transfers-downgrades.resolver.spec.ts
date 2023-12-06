import { Test, TestingModule } from '@nestjs/testing';
import { RequestsForTransfersDowngradesResolver } from './requests-for-transfers-downgrades.resolver';

describe('RequestsForTransfersDowngradesResolver', () => {
  let resolver: RequestsForTransfersDowngradesResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestsForTransfersDowngradesResolver],
    }).compile();

    resolver = module.get<RequestsForTransfersDowngradesResolver>(
      RequestsForTransfersDowngradesResolver,
    );
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
