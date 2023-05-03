import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpStatus,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';
import { GraphQLResolveInfo } from 'graphql';
import { GqlArgumentsHost, GqlExceptionFilter } from '@nestjs/graphql';
import { IGraphError } from '../interfaces/graph-error.interface';
import { LoggerCustom } from '../../config/util/algorithm/logger-custom';
import { LogEnum } from '../enums/log.enum';

export type CatchableException =
  | HttpException
  | QueryFailedError
  | EntityNotFoundError;

// HttpException, QueryFailedError, EntityNotFoundError
// Use Catch with empty params to allow all exceptions
@Catch()
export class AllExceptionsFilter implements GqlExceptionFilter {
  catch(
    exception: CatchableException,
    host: ArgumentsHost,
  ): CatchableException {
    const ctx = GqlArgumentsHost.create(host);
    const info = ctx.getInfo<GraphQLResolveInfo>();

    const responseBody: IGraphError = {
      name: exception.name,
      description: exception.message,
      statusCode: HttpStatus.CONFLICT,
      action: info.path.typename,
      path: info.path.key,
      params: ctx.getArgs(),
      query: '',
      timestamp: new Date().toISOString(),
    };

    return this.transformException(exception, responseBody);
  }

  transformException(
    exception: CatchableException,
    bodyError: IGraphError,
  ): CatchableException {
    let newException = exception;
    if (exception instanceof QueryFailedError) {
      console.log(exception);
      bodyError['description'] = exception.driverError.detail;
      bodyError['statusCode'] = HttpStatus.UNPROCESSABLE_ENTITY;
      bodyError['query'] = exception.query.replaceAll('"', ' ');
      newException = new UnprocessableEntityException(bodyError);
    } else if (exception instanceof EntityNotFoundError) {
      newException = new NotFoundException(bodyError);
    } else {
      newException['response'] = bodyError;
    }
    this.logMe(bodyError);
    return newException;
  }

  logMe(bodyError: IGraphError) {
    LoggerCustom.printComplexLog(
      {
        action: 'Error',
        type: LogEnum.exception,
        method: bodyError.path as string,
      },
      'error',
      bodyError,
    );
  }
}
