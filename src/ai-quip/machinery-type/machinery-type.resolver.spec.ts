import { Test, TestingModule } from '@nestjs/testing';
import { MachineryTypeResolver } from './machinery-type.resolver';
import { MachineryTypeService } from './machinery-type.service';

describe('MachineryTypeResolver', () => {
  let resolver: MachineryTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MachineryTypeResolver, MachineryTypeService],
    }).compile();

    resolver = module.get<MachineryTypeResolver>(MachineryTypeResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
