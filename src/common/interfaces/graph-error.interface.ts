import { HttpStatus } from '@nestjs/common';
import { DateScalar } from '../../config/graphql/date.scalars';

export interface IGraphError {
  name: string;
  description: string;
  statusCode: number;
  action: string;
  path: string | number;
  params: object;
  query: string;
  timestamp: string;
}

export interface IGraphAllError {
  message: string;
  extension: IGraphError;
  data: object;
}
