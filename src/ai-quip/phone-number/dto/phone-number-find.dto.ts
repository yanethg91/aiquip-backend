import { InputType, PickType } from '@nestjs/graphql';
import { UpdatePhoneNumberInput } from './update-phone-number.input';

@InputType({ description: 'Datos de entrada' })
export class PhoneNumberFindDto extends PickType(UpdatePhoneNumberInput, [
  'id',
  'phoneNumber',
]) {}
