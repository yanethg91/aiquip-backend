import { Injectable } from '@nestjs/common';
import { CreateLegalPersonInput } from './dto/create-legal-person.input';
import { UpdateLegalPersonInput } from './dto/update-legal-person.input';

@Injectable()
export class LegalPersonService {
  create(createLegalPersonInput: CreateLegalPersonInput) {
    return 'This action adds a new legalPerson';
  }

  findAll() {
    return `This action returns all legalPerson`;
  }

  findOne(id: number) {
    return `This action returns a #${id} legalPerson`;
  }

  update(id: number, updateLegalPersonInput: UpdateLegalPersonInput) {
    return `This action updates a #${id} legalPerson`;
  }

  remove(id: number) {
    return `This action removes a #${id} legalPerson`;
  }
}
