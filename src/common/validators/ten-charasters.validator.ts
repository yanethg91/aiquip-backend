import {
    ValidationArguments,
    ValidatorConstraint,
    ValidatorConstraintInterface,
} from 'class-validator';
import { validationErrors } from '../validation-error-messages/validaton-error.messages';

@ValidatorConstraint({
  name: 'tenCharacters',
  async: false,
})
export class CharactersValidators implements ValidatorConstraintInterface {
  defaultMessage(validationArguments?: ValidationArguments): string {
    return validationErrors.lessThanTenCharacters(validationArguments[0]);
  }

  validate(
    value: number,
    validationArguments?: ValidationArguments,
  ): boolean | Promise<boolean> {
    return typeof value === 'string'
      ? (value as string).length <= validationArguments[1]
      : value.toString().length <= validationArguments[1];
  }
}
