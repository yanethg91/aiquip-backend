/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { PhoneNumberService } from './phone-number.service';
import { PhoneNumber } from './entities/phone-number.entity';
import { CreatePhoneNumberInput } from './dto/create-phone-number.input';
import { forwardRef, Inject } from '@nestjs/common';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => PhoneNumber)
export class PhoneNumberResolver {
  constructor(
    private readonly phoneNumberService: PhoneNumberService,
    @Inject(forwardRef(() => LegalPersonService))
    private readonly legalPersonService: LegalPersonService,
  ) {}

  @Mutation(() => PhoneNumber)
  @UseGuards(PermissionsGuard)
  @Permissions('phone_number_create')
  createPhoneNumber(
    @Args('createPhoneNumberInput')
    createPhoneNumberInput: CreatePhoneNumberInput,
  ) {
    return this.phoneNumberService.create(createPhoneNumberInput);
  }
}
