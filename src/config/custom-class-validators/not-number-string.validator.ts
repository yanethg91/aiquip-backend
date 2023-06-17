import {
  ValidatorConstraint,
  ValidationArguments,
} from '@nestjs/class-validator';
import { Injectable } from '@nestjs/common';

@ValidatorConstraint({ name: 'NotNumberString', async: true })
@Injectable()
export class NotNumberStringValidator {
  validate(value: any, args: ValidationArguments): boolean {
    if (
      /\d/.test(value as string) ||
      !/^[a-zA-ZÀ-ú ]+$/.test(value as string)
    ) {
      return false;
    }
    return true;
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} contains numbers or/and special characters`;
  }
}
