import { Injectable } from '@nestjs/common';
import { CreatePhoneNumberInput } from './dto/create-phone-number.input';
import { UpdatePhoneNumberInput } from './dto/update-phone-number.input';
import { InjectRepository } from '@nestjs/typeorm';
import { PhoneNumber } from './entities/phone-number.entity';
import {getRepository, Repository, DataSource} from 'typeorm';
import { LegalPersonService } from '../legal-person/legal-person.service';
import {
  AllowedOperation,
  PaginateDTO,
  PaginateOutDTO,
  Pagination,
  SearchFilter,
  Sorting,
} from '@ai-package/nest-common';
import { PhoneNumberFindDto } from './dto/phone-number-find.dto';
import { parseDTO } from '../config/utils/algorithms';
import { errorNotFoundElement } from '../config/errors/not-found-error';
import { error401 } from '../config/errors/unauthorized-error';

@Injectable()
export class PhoneNumberService {
  constructor(
    @InjectRepository(PhoneNumber)
    private readonly phoneNumberRepository: Repository<PhoneNumber>,
    private readonly legalPersonService: LegalPersonService,
  ) {}

  create(createPhoneNumberInput: CreatePhoneNumberInput) {
    return 'This action adds a new phoneNumber';
  }

  async findAll(pagination: PaginateDTO): Promise<PaginateOutDTO<PhoneNumber>> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = pagination;
    const query = getRepository(PhoneNumber)
      .createQueryBuilder('phoneNumber')
      .select('phoneNumber');

    const enabled: SearchFilter = {
      field: 'phoneNumber.enabled',
      operation: AllowedOperation.EQUALS,
      values: ['true'],
    };
    searchFields.push(enabled);
    const defaultSort: Sorting = {
      selector: 'phoneNumber.createdAt',
      desc: false,
    };
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField ? sortField : defaultSort,
      query,
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(phoneNumberFindDto: PhoneNumberFindDto): Promise<PhoneNumber> {
    const where = parseDTO(phoneNumberFindDto);
    const phoneNumber = await this.phoneNumberRepository.findOne({
      where,
      relations: ['legalPerson'],
    });
    if (!phoneNumber) {
      errorNotFoundElement('phoneNumber');
    } else if (!phoneNumber.enabled) {
      error401();
    }
    return phoneNumber;
  }

  update(id: number, updatePhoneNumberInput: UpdatePhoneNumberInput) {
    return `This action updates a #${id} phoneNumber`;
  }

  remove(id: number) {
    return `This action removes a #${id} phoneNumber`;
  }
}
