import { Injectable } from '@nestjs/common';
import { CreateLegalPersonTypeInput } from './dto/create-legal-person-type.input';
import { UpdateLegalPersonTypeInput } from './dto/update-legal-person-type.input';

@Injectable()
export class LegalPersonTypeService {
  create(createLegalPersonTypeInput: CreateLegalPersonTypeInput) {
    return 'This action adds a new legalPersonType';
  }

  findAll() {
    return `This action returns all legalPersonType`;
  }

  findOne(id: number) {
    return `This action returns a #${id} legalPersonType`;
  }

  update(id: number, updateLegalPersonTypeInput: UpdateLegalPersonTypeInput) {
    return `This action updates a #${id} legalPersonType`;
  }

  remove(id: number) {
    return `This action removes a #${id} legalPersonType`;
  }
}
