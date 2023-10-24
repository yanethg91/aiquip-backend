import { Test, TestingModule } from '@nestjs/testing';
import { UomTypeResolver } from './uom-type.resolver';
import { UomTypeService } from './uom-type.service';

describe('UomTypeResolver', () => {
  let resolver: UomTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UomTypeResolver, UomTypeService],
    }).compile();

    resolver = module.get<UomTypeResolver>(UomTypeResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
