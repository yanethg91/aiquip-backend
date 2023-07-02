import {NestMiddleware} from '@nestjs/common';
import {LoggerCustom} from '../util/algorithm/logger-custom';
import {LogEnum} from '../../common/enums/log.enum';

export class LoggerMiddleware implements NestMiddleware {
    use(req: any, res: any, next: (error?: any) => void): any {
        res.on('finish', () => {
            const method = req.body.query
                ? this.findQueryMethod(req.body.query as string)
                : '';
            const {statusCode} = res;
            if (method.length > 2) {
                LoggerCustom.printSimpleLog(
                    {
                        action: 'Petición',
                        method,
                        code: statusCode as string,
                        type: LogEnum.HTTP,
                        ip: req.ip as string,
                    },
                    process.env.LOG_PETITION == 'true' ? 'warn' : 'log',
                );
            }
        });
        return next();
    }

    findQueryMethod(query: string) {
        try {
            return query.trim().split('{')[1].trim().split('(')[0] ?? 'I dont know';
        } catch (e) {
            return 'I dont know';
        }
    }
}
