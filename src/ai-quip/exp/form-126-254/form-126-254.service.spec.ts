import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Form126_254Service } from './form-126-254.service';
import { Form126_254 } from './entities/form-126-254.entity';

describe('Form126_254Service', () => {
  let service: Form126_254Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_254Service,
        { provide: getRepositoryToken(Form126_254), useValue: {} },
      ],
    }).compile();

    service = module.get<Form126_254Service>(Form126_254Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
