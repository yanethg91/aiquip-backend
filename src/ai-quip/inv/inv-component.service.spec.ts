import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvComponentService } from './inv-component.service';
import { InvComponent } from './entities/inv-component.entity';

describe('InvComponentService', () => {
  let service: InvComponentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvComponentService,
        { provide: getRepositoryToken(InvComponent), useValue: {} },
      ],
    }).compile();

    service = module.get<InvComponentService>(InvComponentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
