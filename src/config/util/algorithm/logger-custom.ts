import { Logger } from '@nestjs/common';
import { ILog } from '../../../common/interfaces/log.interface';
import { LogLevelType } from '../../../common/types/log-level.type';

export class LoggerCustom {
  private static _logger = new Logger('HTTP');

  static printSimpleLog(body: ILog, logLevel: LogLevelType) {
    const extraInfo = body.ip ? `desde ${body.ip}` : '';
    LoggerCustom._logger[logLevel](
      `[${body.type}]: ${body.action} en el método ${body.method} con código ${body.code} ${extraInfo}`,
    );
  }

  static printComplexLog(body: ILog, logLevel: LogLevelType, extra: object) {
    LoggerCustom._logger[logLevel](
      `[${body.type}]: ${body.action} en el método ${
        body.method
      } con los datos ${JSON.stringify(extra)}`,
    );
  }
}
