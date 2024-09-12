import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PhoneNumberService } from './phone-number.service';
import { PhoneNumber } from './entities/phone-number.entity';
import { CreatePhoneNumberInput } from './dto/create-phone-number.input';
import { UpdatePhoneNumberInput } from './dto/update-phone-number.input';
import { forwardRef, Inject } from '@nestjs/common';
import { LegalPersonService } from '../legal-person/legal-person.service';

@Resolver(() => PhoneNumber)
export class PhoneNumberResolver {
  constructor(
    private readonly phoneNumberService: PhoneNumberService,
    @Inject(forwardRef(() => LegalPersonService))
    private readonly legalPersonService: LegalPersonService,
  ) {}

  @Mutation(() => PhoneNumber)
  createPhoneNumber(
    @Args('createPhoneNumberInput')
    createPhoneNumberInput: CreatePhoneNumberInput,
  ) {
    return this.phoneNumberService.create(createPhoneNumberInput);
  }
}
