import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSourceConfig } from './config/type-orm/datasource.config';
import { WinstonModule } from 'nest-winston';
import { format, transports } from 'winston';
import { NestExpressApplication } from '@nestjs/platform-express';
import DailyRotateFile from 'winston-daily-rotate-file';
import { useContainer } from '@nestjs/class-validator';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Seed1576405409745 } from './config/seeds/migrations/Seed1576405409745';
import { Seed1576405409746 } from './config/seeds/migrations/Seed1576405409746';
import { Seed1635081287026 } from './config/seeds/migrations/Seed1635081287026';

async function bootstrap(): Promise<void> {
  const defaultPort = 8881;

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: WinstonModule.createLogger({
      format: format.combine(
        format.timestamp(),
        format.splat(),
        format.printf((info) => {
          return `${info.timestamp as string} ${info.level}: ${
            info.message as string
          }`;
        }),
      ),
      transports: [
        // new transports.File({
        //   filename: 'logs/error.log',
        //   level: 'error',
        //   format: format.combine(
        //     format.timestamp(),
        //     format.splat(),
        //     format.printf((info) => {
        //       return `${info.timestamp as string} ${info.level}: ${
        //         info.message as string
        //       }`;
        //     }),
        //   ),
        // }),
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
              return `${info.timestamp as string} ${info.level}: ${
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
              return `${info.timestamp as string} ${info.level}: ${
                info.message as string
              }`;
            }),
          ),
        }),
      ],
    }),
  });
  const config = app.get(ConfigService);

  // Initialize datasource
  await DataSourceConfig.getConnection(config)
    .initialize()
    .then(() => {
      console.log(
        `DB initialize at ${process.env.TYPEORM_HOST}:${process.env.TYPEORM_PORT}`,
      );
    });

  DataSourceConfig.getConnection(config).migrations.push(
    ...[
      new Seed1576405409745(DataSourceConfig.getConnection(config)),
      new Seed1576405409746(DataSourceConfig.getConnection(config)),
      new Seed1635081287026(DataSourceConfig.getConnection(config)),
    ],
  );

  await DataSourceConfig.getConnection(config).runMigrations();

  if (config.get('RUN_MIGRATIONS_ON_START') == true)
    await DataSourceConfig.getConnection(config).runMigrations();

  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.useGlobalPipes(new ValidationPipe());
  // app.useGlobalFilters(new AllExceptionsFilter());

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
