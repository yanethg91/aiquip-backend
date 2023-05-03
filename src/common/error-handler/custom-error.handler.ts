import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorMessages } from '../../config/util/messages/error.messages';

export class ExampleException extends HttpException {
  constructor() {
    super('Example Error', ErrorMessages.empty.code, {
      description: 'Example message',
    });
  }
}
