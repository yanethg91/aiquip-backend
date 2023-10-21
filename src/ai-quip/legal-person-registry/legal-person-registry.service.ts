import { Injectable } from '@nestjs/common';
import { CreateLegalPersonRegistryInput } from './dto/create-legal-person-registry.input';
import { UpdateLegalPersonRegistryInput } from './dto/update-legal-person-registry.input';

@Injectable()
export class LegalPersonRegistryService {
  create(createLegalPersonRegistryInput: CreateLegalPersonRegistryInput) {
    return 'This action adds a new legalPersonRegistry';
  }

  findAll() {
    return `This action returns all legalPersonRegistry`;
  }

  findOne(id: number) {
    return `This action returns a #${id} legalPersonRegistry`;
  }

  update(id: number, updateLegalPersonRegistryInput: UpdateLegalPersonRegistryInput) {
    return `This action updates a #${id} legalPersonRegistry`;
  }

  remove(id: number) {
    return `This action removes a #${id} legalPersonRegistry`;
  }
}
