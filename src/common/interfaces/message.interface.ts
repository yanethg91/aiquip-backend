import { HttpStatus } from '@nestjs/common';

export interface IMessage {
  title: string;
  description: string;
  code: HttpStatus;
}
