import { isObject } from '@nestjs/class-validator';

export function reasign<T>(
  origin: T,
  destiny: T,
  ignore: string[] = [],
): unknown {
  for (const i in destiny) {
    if (
      Object.prototype.hasOwnProperty.call(destiny, i) &&
      Object.prototype.hasOwnProperty.call(origin, i)
    ) {
      if (ignore.includes(i)) {
        continue;
      }
      if (typeof origin[i] == 'object') {
        reasign(origin[i], destiny[i]);
      } else destiny[i] = origin[i];
    }
  }
  return destiny;
}
