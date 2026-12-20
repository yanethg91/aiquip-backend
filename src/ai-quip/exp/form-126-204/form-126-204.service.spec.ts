import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Form126_204Service } from './form-126-204.service';
import { Form126_204 } from './entities/form-126-204.entity';

describe('Form126_204Service', () => {
  let service: Form126_204Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_204Service,
        { provide: getRepositoryToken(Form126_204), useValue: {} },
      ],
    }).compile();

    service = module.get<Form126_204Service>(Form126_204Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
