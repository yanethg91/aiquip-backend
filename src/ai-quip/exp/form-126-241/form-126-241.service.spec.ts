import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Form126_241Service } from './form-126-241.service';
import { Form126_241 } from './entities/form-126-241.entity';

describe('Form126_241Service', () => {
  let service: Form126_241Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Form126_241Service,
        { provide: getRepositoryToken(Form126_241), useValue: {} },
      ],
    }).compile();

    service = module.get<Form126_241Service>(Form126_241Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
