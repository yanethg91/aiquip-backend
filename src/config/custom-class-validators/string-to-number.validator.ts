import {
  ValidatorConstraint,
  ValidationArguments,
} from '@nestjs/class-validator';
import { Injectable } from '@nestjs/common';

@ValidatorConstraint({ name: 'StringToNumber', async: true })
@Injectable()
export class StringToNumberValidator {
  validate(value: any, args: ValidationArguments): boolean {
    return !isNaN(+value);
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} contains others characters besides the number`;
  }
}
