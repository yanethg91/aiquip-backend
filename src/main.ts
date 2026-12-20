import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { graphqlUploadExpress } from 'graphql-upload';

/**
 * aiQuip backend — NestJS + GraphQL + TypeORM (PostgreSQL/SQLite).
 * Sirve en /graphql el contrato completo esperado por el frontend Angular.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  // Subidas multipart para el cliente Apollo 'storage' (bucket aiquip)
  app.use(graphqlUploadExpress({ maxFileSize: 50_000_000, maxFiles: 10 }));
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: false, validateCustomDecorators: true }));
  app.enableCors({
    origin: true,
    credentials: true,
  });
  const port = Number(process.env.PORT ?? 8888);
  await app.listen(port);
  console.log(`aiQuip backend listo en http://localhost:${port}/graphql`);
}
bootstrap();
