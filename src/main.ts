import { useContainer } from '@nestjs/class-validator';
import { ValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { WinstonModule } from 'nest-winston';
import { format, transports } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import * as dotenv from 'dotenv';
import { AppModule } from './app.module';

// Load env vars BEFORE creating NestJS app
dotenv.config({ path: '.env' });

async function bootstrap(): Promise<void> {
  const defaultPort = 8881;

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: WinstonModule.createLogger({
      format: format.combine(
        format.timestamp(),
        format.splat(),
        format.printf((info) => {
          return `${info['timestamp'] as string} ${info.level}: ${
            info.message as string
          }`;
        }),
      ),
      transports: [
        new DailyRotateFile({
          dirname: process.env.LOGS_DIR || 'logs',
          filename: `%DATE%-${process.env.LOGS_FILE_NAME || 'errors'}.log`,
          datePattern: 'YYYY-MM-DD',
          level: 'error',
        }),
        new DailyRotateFile({
          dirname: process.env.LOGS_DIR || 'logs',
          filename: `%DATE%-info.log`,
          datePattern: 'YYYY-MM-DD',
          format: format.combine(
            format.timestamp(),
            format.splat(),
            format.printf((info) => {
              return `${info['timestamp'] as string} ${info.level}: ${
                info.message as string
              }`;
            }),
          ),
          level: 'warn',
        }),
        new transports.Console({
          format: format.combine(
            format.colorize(),
            format.cli(),
            format.splat(),
            format.timestamp(),
            format.printf((info) => {
              return `${info['timestamp'] as string} ${info.level}: ${
                info.message as string
              }`;
            }),
          ),
        }),
      ],
    }),
  });
  const config = app.get(ConfigService);

  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
    origin: '*',
  });
  await app
    .listen(
      process.env.APP_PORT || defaultPort,
      process.env.APP_HOST || '0.0.0.0',
    )
    .then(() =>
      console.log(
        `Server Started on port ${process.env.APP_PORT || defaultPort}`,
      ),
    );
}

bootstrap().then(() => console.log('All is well'));
