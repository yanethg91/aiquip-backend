import { LogEnum } from '../enums/log.enum';

export interface ILog {
  type: LogEnum;
  action: string;
  method?: string;
  code?: string;
  ip?: string;
}
