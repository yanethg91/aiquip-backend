import { Test, TestingModule } from '@nestjs/testing';
import { MachinaryTypeResolver } from './machinary-type.resolver';
import { MachinaryTypeService } from './machinary-type.service';

describe('MachinaryTypeResolver', () => {
  let resolver: MachinaryTypeResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MachinaryTypeResolver, MachinaryTypeService],
    }).compile();

    resolver = module.get<MachinaryTypeResolver>(MachinaryTypeResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
